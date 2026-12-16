// Pro Premium Academy — Zero-Touch Download Mirror Config (v27.0)
// To switch ALL download cards on this shard to an Iran S3 mirror without editing Maktabkhooneh:
//   1. Set override_primary: true
//   2. Set primary_base_url: "https://your-s3-domain.ir/assets" (mirrors /{repo}/{tag}/{filename})
//   3. Run: git add mirror_config.js && git commit -m "Switch mirror" && git push
window.PRO_PREMIUM_MIRROR_CONFIG = {
  version: 1,
  override_primary: false,
  primary_base_url: "",
  fallback_base_url: "",
  notice_fa: ""
};
