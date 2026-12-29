import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { env, argv, platform, versions, execPath, exit } from 'node:process';

const target = argv[2] ?? '--desktop';
if (!['--web', '--hub', '--desktop', '--android'].includes(target)) {
  console.error('Use npm run doctor -- [--web | --hub | --desktop | --android]');
  exit(2);
}

let missing = 0;
function check(name, ok, fix) {
  if (!ok) missing++;
  console.log(ok ? 'OK    ' + name : 'FIX   ' + name + ' — ' + fix);
}
function run(command, ...args) {
  const result = spawnSync(command, args, { encoding: 'utf8', windowsHide: true, timeout: 30_000 });
  return result.status === 0 ? result.stdout.trim() : '';
}
function hasVersionDir(parent, file) {
  return existsSync(parent) && readdirSync(parent).some(dir => existsSync(join(parent, dir, file)));
}

const node = readFileSync('.node-version', 'utf8').trim();
const npm = JSON.parse(readFileSync('package.json', 'utf8')).packageManager.slice(4);
check('Git', run('git', '--version'), 'Install Git and make it available on PATH.');
check('Node ' + node, versions.node === node, 'Use .node-version. On this Windows setup dot-source scripts/enter.ps1.');
check('npm ' + npm, env.npm_execpath && run(execPath, env.npm_execpath, '--version') === npm,
  'Use the npm bundled with the pinned Node and run this check via npm run doctor.');
check('Workspace dependencies', ['vite', 'typescript', '@playwright/test', '@aurora/ui', '@aurora/client']
  .every(name => existsSync(join('node_modules', name, 'package.json'))), 'Run npm ci at the repository root.');

if (target !== '--web') {
  const rust = readFileSync('rust-toolchain.toml', 'utf8').match(/channel\s*=\s*"([^"]+)"/)[1];
  const fix = 'Install Rust through rustup, then run rustup show active-toolchain here.';
  check('Rust ' + rust, run('rustc', '--version').startsWith('rustc ' + rust + ' '), fix);
  check('Cargo, rustfmt and Clippy', ['cargo', 'rustfmt', 'cargo-clippy'].every(bin => run(bin, '--version')), fix);
  if (platform === 'win32') {
    const programs = env['ProgramFiles(x86)'] || env.ProgramFiles;
    const vswhere = join(programs, 'Microsoft Visual Studio', 'Installer', 'vswhere.exe');
    check('MSVC x64/x86', run(vswhere, '-products', '*', '-requires',
      'Microsoft.VisualStudio.Component.VC.Tools.x86.x64', '-property', 'installationPath'),
    'Add Desktop development with C++ in Visual Studio Installer.');
    check('Windows SDK', hasVersionDir(join(programs, 'Windows Kits', '10', 'Lib'), 'um/x64/dbghelp.lib'),
      'Add the Windows SDK in Visual Studio Installer.');
    if (target === '--desktop') {
      const roots = [programs, env.ProgramFiles, env.LOCALAPPDATA].filter(Boolean);
      check('WebView2', roots.some(root => hasVersionDir(join(root, 'Microsoft', 'EdgeWebView', 'Application'),
        'msedgewebview2.exe')), 'Install Microsoft WebView2 Runtime.');
    }
  } else {
    check('C compiler for bundled SQLite', run('cc', '--version') || run('gcc', '--version'),
      'Install the platform build tools.');
    if (target === '--desktop' && platform === 'linux') {
      check('WebKitGTK', run('pkg-config', '--modversion', 'webkit2gtk-4.1'), 'Install Tauri Linux prerequisites.');
    }
    if (target === '--desktop' && platform === 'darwin') {
      check('Xcode tools', run('xcode-select', '-p'), 'Install the Xcode command line tools.');
    }
  }
}

if (target === '--android') {
  check('JDK', env.JAVA_HOME && run(join(env.JAVA_HOME, 'bin', 'javac'), '-version'), 'Set JAVA_HOME to your JDK.');
  check('Android SDK', env.ANDROID_HOME && hasVersionDir(join(env.ANDROID_HOME, 'platforms'), 'android.jar'),
    'Set ANDROID_HOME and install an Android SDK platform.');
  check('Android NDK', env.NDK_HOME && existsSync(join(env.NDK_HOME, 'toolchains', 'llvm')),
    'Set NDK_HOME to the installed side-by-side NDK directory.');
  const installed = run('rustup', 'target', 'list', '--installed').split(/\s+/);
  for (const triple of ['aarch64-linux-android', 'x86_64-linux-android']) {
    check(triple, installed.includes(triple), 'Run rustup target add ' + triple);
  }
}

if (missing) exit(1);
console.log('Prerequisites found for ' + target.slice(2) + '. Use the build and tests to verify them.');
