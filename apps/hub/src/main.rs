use aurora_core::{Host, PreviewInfo};
use axum::{Json, Router, routing::get};
use std::net::Ipv4Addr;
use tokio::net::TcpListener;
use tower_http::services::ServeDir;

fn router() -> Router {
    let assets = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../web/dist");
    Router::new()
        .route(
            "/api/v1/health",
            get(async || Json(PreviewInfo::new(Host::Hub))),
        )
        .fallback_service(ServeDir::new(assets))
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let storage = aurora_storage::PreviewStore::open()?;
    storage.check()?;
    let port = std::env::var("AURORA_HUB_PORT")
        .unwrap_or_else(|_| "4317".into())
        .parse::<u16>()?;
    let listener = TcpListener::bind((Ipv4Addr::LOCALHOST, port)).await?;
    println!(
        "Aurora development hub on http://{} (loopback only)",
        listener.local_addr()?
    );
    axum::serve(listener, router())
        .with_graceful_shutdown(async {
            let _ = tokio::signal::ctrl_c().await;
        })
        .await?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{
        body::{Body, to_bytes},
        http::{Request, StatusCode},
    };
    use tower::ServiceExt;

    #[tokio::test]
    async fn health_matches_the_shared_example() {
        let response = router()
            .oneshot(Request::get("/api/v1/health").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let body = to_bytes(response.into_body(), 1024).await.unwrap();
        let examples: serde_json::Value =
            serde_json::from_str(include_str!("../../../contracts/preview.json")).unwrap();
        assert_eq!(
            serde_json::from_slice::<serde_json::Value>(&body).unwrap(),
            examples["hub"]
        );
    }
}
