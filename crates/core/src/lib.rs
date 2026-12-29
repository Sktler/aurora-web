//! Shared, transport-independent contracts. Callers cannot supply their own host identity.

use serde::Serialize;

#[derive(Serialize, Debug, PartialEq)]
#[serde(rename_all = "lowercase")]
pub enum Host {
    Desktop,
    Hub,
}

#[derive(Serialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct PreviewInfo {
    protocol_version: u8,
    host: Host,
    simulated: bool,
}

impl PreviewInfo {
    pub fn new(host: Host) -> Self {
        Self {
            protocol_version: 1,
            host,
            simulated: true,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::Value;

    #[test]
    fn both_hosts_match_the_same_client_examples() {
        let examples: Value =
            serde_json::from_str(include_str!("../../../contracts/preview.json")).unwrap();
        for (host, key) in [(Host::Hub, "hub"), (Host::Desktop, "desktop")] {
            assert_eq!(
                serde_json::to_value(PreviewInfo::new(host)).unwrap(),
                examples[key]
            );
        }
    }
}
