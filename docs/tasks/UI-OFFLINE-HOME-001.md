# UI-OFFLINE-HOME-001 — Home cup image absent during offline development test

- Status: Owner observation recorded2December2026; not independently reproduced or diagnosed. No implementation assigned.
- Evidence: During TEST-NFC-TRIAL-001 on iPhone13mini/current served mainb7768ac, Andrew confirms Wi-Fi and Mobile Data off and DG form still visible, but Home cup image does not load. No image screenshot/error details or standalone-build result supplied yet.
- Source check: HomeScreen.js uses static require for src/assets/images/cup_image.png, not a hard-coded external image URL. Development asset delivery/caching may explain offline behavior; that is an inference, not proven cause. Do not label production offline failure or dismiss the observation without standalone check.
- Next validation: Confirm image when network restored, then cold-launch/read Home on exact standalone offline candidate. Record actual native build/source/network state and asset presence/loading. Existing development-client bootstrap/asset limits remain separate from local saved-data retention.
- Non-scope: Current NFC/write/scoring/store/notes behavior, native/dependency changes, firmware/battery run or replacing the image without diagnosis. Keep active loaded-form offline Save/rescan test running; no code reload while offline.
- Required review if fixed later: scoped UI/asset/bundle review and actual offline standalone acceptance. No automatic passing result inferred here.
