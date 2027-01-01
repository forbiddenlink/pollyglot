# Changelog

## [1.7.4](https://github.com/forbiddenlink/pollyglot/compare/v1.7.3...v1.7.4) (2027-01-01)


### Bug Fixes

* **deps:** put the Trigger.dev SDK on the build package's version ([#168](https://github.com/forbiddenlink/pollyglot/issues/168)) ([a139017](https://github.com/forbiddenlink/pollyglot/commit/a13901760d3b45a34a31b3aa97b6e093da478ffe))

## [1.7.3](https://github.com/forbiddenlink/pollyglot/compare/v1.7.2...v1.7.3) (2026-12-31)


### Bug Fixes

* send support mail to an address we control ([#164](https://github.com/forbiddenlink/pollyglot/issues/164)) ([f571584](https://github.com/forbiddenlink/pollyglot/commit/f571584aee6130fb9f5af0204a5124a9626e2e74))

## [1.7.2](https://github.com/forbiddenlink/pollyglot/compare/v1.7.1...v1.7.2) (2026-12-30)


### Bug Fixes

* **deps:** raise mongoose floor to patched 9.13.5 ([#161](https://github.com/forbiddenlink/pollyglot/issues/161)) ([e81e92f](https://github.com/forbiddenlink/pollyglot/commit/e81e92fc027bb91183b34abc4bfe20ff0da4702e))

## [1.7.1](https://github.com/forbiddenlink/pollyglot/compare/v1.7.0...v1.7.1) (2026-12-22)


### Bug Fixes

* **deps:** bump next to 16.5.3 (Dec 15 security release) ([#156](https://github.com/forbiddenlink/pollyglot/issues/156)) ([5d5a036](https://github.com/forbiddenlink/pollyglot/commit/5d5a036e12529aa00ec950fee7c1d72d1906f732))
* **deps:** move parse5 to 8.1.1 for GHSA-wp8c-jm64-5g84 ([#158](https://github.com/forbiddenlink/pollyglot/issues/158)) ([208df38](https://github.com/forbiddenlink/pollyglot/commit/208df38d850a02606fb66420ebd92cfcf549c5b0))

## [1.7.0](https://github.com/forbiddenlink/pollyglot/compare/v1.6.5...v1.7.0) (2026-12-16)


### Features

* **seo:** add llms.txt for AI search ([#150](https://github.com/forbiddenlink/pollyglot/issues/150)) ([bc047d3](https://github.com/forbiddenlink/pollyglot/commit/bc047d3626fe0d7434ad331eb47abe3ec617a205))


### Bug Fixes

* **deps:** patch vite and semver advisories ([#152](https://github.com/forbiddenlink/pollyglot/issues/152)) ([7b4e6f2](https://github.com/forbiddenlink/pollyglot/commit/7b4e6f281d75c054b9162d8a7bb1f869d7e8c5e5))

## [1.6.5](https://github.com/forbiddenlink/pollyglot/compare/v1.6.4...v1.6.5) (2026-12-13)


### Bug Fixes

* **deps:** move mongoose override to 9.x to clear mongodb and mongoose alerts ([#147](https://github.com/forbiddenlink/pollyglot/issues/147)) ([5d224ed](https://github.com/forbiddenlink/pollyglot/commit/5d224ed0a57927cdcc80c031ce07907f31505b6c))
* **ui:** fully hide the empty toast pill when it has the hidden class ([#149](https://github.com/forbiddenlink/pollyglot/issues/149)) ([6ec0be7](https://github.com/forbiddenlink/pollyglot/commit/6ec0be76558dac371e80b4145c57ac607858a7ac))

## [1.6.4](https://github.com/forbiddenlink/pollyglot/compare/v1.6.3...v1.6.4) (2026-12-07)


### Bug Fixes

* **deps:** raise mongoose override floor to the patched release ([#145](https://github.com/forbiddenlink/pollyglot/issues/145)) ([2dc67fd](https://github.com/forbiddenlink/pollyglot/commit/2dc67fd8edca011f0ac5073107a1b95073bac74b))
* **release:** request workflows permission on the release app token ([#143](https://github.com/forbiddenlink/pollyglot/issues/143)) ([617a92a](https://github.com/forbiddenlink/pollyglot/commit/617a92ae67b9bf1d5f6f3372442c57fa96e52099))

## [1.6.3](https://github.com/forbiddenlink/pollyglot/compare/v1.6.2...v1.6.3) (2026-12-01)


### Bug Fixes

* **deps:** upgrade Upstash SDKs for security advisories ([#139](https://github.com/forbiddenlink/pollyglot/issues/139)) ([67e67f4](https://github.com/forbiddenlink/pollyglot/commit/67e67f4525114a4d6a54999fb15dd1250e6db51f))

## [1.6.2](https://github.com/forbiddenlink/pollyglot/compare/v1.6.1...v1.6.2) (2026-12-01)


### Bug Fixes

* **deps:** update non-major (automerge) ([#136](https://github.com/forbiddenlink/pollyglot/issues/136)) ([c91b8bc](https://github.com/forbiddenlink/pollyglot/commit/c91b8bc982a05de336c0554afe5985d22d8776ea))

## [1.6.1](https://github.com/forbiddenlink/pollyglot/compare/v1.6.0...v1.6.1) (2026-11-27)


### Bug Fixes

* **practice:** make Pronunciation Practice heading readable on dark header ([#133](https://github.com/forbiddenlink/pollyglot/issues/133)) ([e0fc611](https://github.com/forbiddenlink/pollyglot/commit/e0fc611001aa9b870934525c7625c63d99750615))
* **ui:** stop toasts hiding early, size toast to its text, make example chips match their text ([#131](https://github.com/forbiddenlink/pollyglot/issues/131)) ([e695943](https://github.com/forbiddenlink/pollyglot/commit/e69594399ae8604f8c13597f51a25494272c262e))

## [1.6.0](https://github.com/forbiddenlink/pollyglot/compare/v1.5.1...v1.6.0) (2026-11-25)


### Features

* migrate TTS and STT from Magica to Spiral ([#127](https://github.com/forbiddenlink/pollyglot/issues/127)) ([59cadbc](https://github.com/forbiddenlink/pollyglot/commit/59cadbcdada670d36e97171cc5211b675f67a31c))


### Bug Fixes

* **ai:** move chat off gpt-4o-mini before its 2027-01-14 shutdown ([#128](https://github.com/forbiddenlink/pollyglot/issues/128)) ([89b7d4a](https://github.com/forbiddenlink/pollyglot/commit/89b7d4aa3237c1f76e961d8b10f26575639188fb))
* **tts:** move OpenAI fallback off tts-1 ahead of 2027-01-06 shutdown ([#130](https://github.com/forbiddenlink/pollyglot/issues/130)) ([a6fdaa3](https://github.com/forbiddenlink/pollyglot/commit/a6fdaa39b55a5051fcfa5b4c185399e6dd01c4c6))

## [1.5.1](https://github.com/forbiddenlink/pollyglot/compare/v1.5.0...v1.5.1) (2026-11-21)


### Bug Fixes

* **deps:** resolve the minimatch advisory ([#122](https://github.com/forbiddenlink/pollyglot/issues/122)) ([6ead897](https://github.com/forbiddenlink/pollyglot/commit/6ead8975ab61a285745eefbf1e0fac9b93056b45))
* keep invalid translation requests out of server error logs ([#125](https://github.com/forbiddenlink/pollyglot/issues/125)) ([2ad72e2](https://github.com/forbiddenlink/pollyglot/commit/2ad72e246dd6ed499fa1aa1238bce5fbb53db9a3))
* **sentry:** flush after capturing 5xx messages ([#126](https://github.com/forbiddenlink/pollyglot/issues/126)) ([fe9df36](https://github.com/forbiddenlink/pollyglot/commit/fe9df361809d931c676a27877df31a66bc64be7b))
* surface production failures without collecting user input ([#124](https://github.com/forbiddenlink/pollyglot/issues/124)) ([8b427d0](https://github.com/forbiddenlink/pollyglot/commit/8b427d00513e678bebd4697dd9dfa13a32f6f5b1))

## [1.5.0](https://github.com/forbiddenlink/pollyglot/compare/v1.4.3...v1.5.0) (2026-11-15)


### Features

* **share:** link shared translations so the recipient sees the result ([#116](https://github.com/forbiddenlink/pollyglot/issues/116)) ([390a985](https://github.com/forbiddenlink/pollyglot/commit/390a985dcbc74b58531b6c42779f218ad15f7948))

## [1.4.3](https://github.com/forbiddenlink/pollyglot/compare/v1.4.2...v1.4.3) (2026-11-15)


### Bug Fixes

* **translate:** check response.ok before parsing the body ([#114](https://github.com/forbiddenlink/pollyglot/issues/114)) ([1dea1c3](https://github.com/forbiddenlink/pollyglot/commit/1dea1c382e4d92686abc0d3aa7836e82b6403ecd))

## [1.4.2](https://github.com/forbiddenlink/pollyglot/compare/v1.4.1...v1.4.2) (2026-11-15)


### Bug Fixes

* **deps:** bump next to 16.4.5 (security) ([#111](https://github.com/forbiddenlink/pollyglot/issues/111)) ([e2e7d6b](https://github.com/forbiddenlink/pollyglot/commit/e2e7d6b910ed45f9bc630563f72776969f43d41d))
* **history:** drop malformed saved history entries instead of crashing later ([#113](https://github.com/forbiddenlink/pollyglot/issues/113)) ([f44414a](https://github.com/forbiddenlink/pollyglot/commit/f44414ab21e8b8f977a3da56a2a80bcaf5000751))

## [1.4.1](https://github.com/forbiddenlink/pollyglot/compare/v1.4.0...v1.4.1) (2026-11-11)


### Bug Fixes

* **observability:** move Langfuse tracing to SDK v6 before v4 cutover ([#109](https://github.com/forbiddenlink/pollyglot/issues/109)) ([5a4e253](https://github.com/forbiddenlink/pollyglot/commit/5a4e25331604ac2bcb21389ab8333db9aa351101))

## [1.4.0](https://github.com/forbiddenlink/pollyglot/compare/v1.3.0...v1.4.0) (2026-11-03)


### Features

* route-map hero and restyled page system ([#108](https://github.com/forbiddenlink/pollyglot/issues/108)) ([d785ab3](https://github.com/forbiddenlink/pollyglot/commit/d785ab35e78952fb5f9713d861d8689e5a4a5911))


### Bug Fixes

* **api:** make the deployed function load its runtime modules ([#105](https://github.com/forbiddenlink/pollyglot/issues/105)) ([a6c9243](https://github.com/forbiddenlink/pollyglot/commit/a6c9243eb09f23e6b50f852aafe6ba2e46f4f6c4))
* quick-audit repairs for API abuse limits, errors and mobile UI ([#107](https://github.com/forbiddenlink/pollyglot/issues/107)) ([b13c636](https://github.com/forbiddenlink/pollyglot/commit/b13c636091d0451090debe5d93805ac55e6648b5))

## [1.3.0](https://github.com/forbiddenlink/pollyglot/compare/v1.2.3...v1.3.0) (2026-10-31)


### Features

* add branded 404 page ([#100](https://github.com/forbiddenlink/pollyglot/issues/100)) ([52776d5](https://github.com/forbiddenlink/pollyglot/commit/52776d5b728f95a7f91a1d0a57f299a284999f57))
* replace hero glyph ribbon with a phrase card ([#102](https://github.com/forbiddenlink/pollyglot/issues/102)) ([34722ad](https://github.com/forbiddenlink/pollyglot/commit/34722ad45e0594203bc9f8b3d0913a3b97391706))

## [1.2.3](https://github.com/forbiddenlink/pollyglot/compare/v1.2.2...v1.2.3) (2026-10-29)


### Bug Fixes

* **deps:** raise systeminformation and @hono/node-server override floors ([#98](https://github.com/forbiddenlink/pollyglot/issues/98)) ([300e3e5](https://github.com/forbiddenlink/pollyglot/commit/300e3e5db1b861dde4911dd683a6b0ace44319a6))

## [1.2.2](https://github.com/forbiddenlink/pollyglot/compare/v1.2.1...v1.2.2) (2026-10-27)


### Bug Fixes

* **deps:** patch undici and zod, bump trigger.dev to 4.8.1 ([#95](https://github.com/forbiddenlink/pollyglot/issues/95)) ([1040936](https://github.com/forbiddenlink/pollyglot/commit/1040936c571c8cfaca1e7959aa8160843dce984a))

## [1.2.1](https://github.com/forbiddenlink/pollyglot/compare/v1.2.0...v1.2.1) (2026-10-23)


### Bug Fixes

* **deps:** raise override floors so ip-address and vite resolve to patched versions ([#90](https://github.com/forbiddenlink/pollyglot/issues/90)) ([4348da8](https://github.com/forbiddenlink/pollyglot/commit/4348da8767d97707a178d846aa055dd26db43609))

## [1.2.0](https://github.com/forbiddenlink/pollyglot/compare/v1.1.1...v1.2.0) (2026-10-15)


### Features

* keep translation work recoverable when requests and drafts change ([42f2e69](https://github.com/forbiddenlink/pollyglot/commit/42f2e690cc063670b29c72f5984cba6960cfaa82))
* make supporting pages useful and consistent with the translator ([aa38c2d](https://github.com/forbiddenlink/pollyglot/commit/aa38c2d30cbaa55189d96b30e91990c7d9d7093f))
* put translation first with a responsive editorial workspace ([d3d1814](https://github.com/forbiddenlink/pollyglot/commit/d3d18148816896222a1c5d0e0d656a825b298070))
* redesign PollyGlot and make translation work recoverable ([cafcd31](https://github.com/forbiddenlink/pollyglot/commit/cafcd319e769f355bdc33911f3b6faca14dd3107))


### Bug Fixes

* **api:** durable rate limits + feat(voice): server speech-to-text fallback ([#85](https://github.com/forbiddenlink/pollyglot/issues/85)) ([3cff0c0](https://github.com/forbiddenlink/pollyglot/commit/3cff0c0f9ad9eafb3a82af041d891966c7426358))
* **deps:** apply override fix plan ([#72](https://github.com/forbiddenlink/pollyglot/issues/72)) ([4b27c51](https://github.com/forbiddenlink/pollyglot/commit/4b27c51743fee7347eb395817c2f356935456958))
* **deps:** bound override for shell-quote ([#79](https://github.com/forbiddenlink/pollyglot/issues/79)) ([473a6c1](https://github.com/forbiddenlink/pollyglot/commit/473a6c18292ff8931e7576937bbcf00c551991aa))
* keep local tooling private when deploying reviewed previews ([9e6a110](https://github.com/forbiddenlink/pollyglot/commit/9e6a1108627c3629a02a7656f9d7085d4175ede0))
* keep provider error details out of live QA evidence ([5128fdf](https://github.com/forbiddenlink/pollyglot/commit/5128fdf9b4d87d49ecf1ab4dd5cc028f31ddb1db))
* keep translation controls accessible and stable on mobile ([eabf960](https://github.com/forbiddenlink/pollyglot/commit/eabf96033b7b53efa7a38dfea5b9d6b9a7e7fd42))
* let deployed pages reach translation and speech endpoints ([a6b3c7c](https://github.com/forbiddenlink/pollyglot/commit/a6b3c7c56ac24264b4519d0b8c7e1701fc2ef036))
* make API installs repeatable against declared dependencies ([1252670](https://github.com/forbiddenlink/pollyglot/commit/125267068519aef2140b8e4cbbe6cbeedb7c27df))
* preserve usable translations when undoing clear ([0e5c65d](https://github.com/forbiddenlink/pollyglot/commit/0e5c65d4f476212fbf27490671c61a59373b8ac6))
* restore deployed translation and speech API access ([096b4bb](https://github.com/forbiddenlink/pollyglot/commit/096b4bb15c938212bc1e831598e7600798713ac1))
* **seo:** use absolute canonical, og:url and image URLs on the real domain ([#84](https://github.com/forbiddenlink/pollyglot/issues/84)) ([a254e3a](https://github.com/forbiddenlink/pollyglot/commit/a254e3a5fe1fd2b3ca3b281509a66af86165af13))
* use the documented MiniMax speech endpoint ([84169fe](https://github.com/forbiddenlink/pollyglot/commit/84169feab4cf6fe08ce06719e9e47392f9b63012))
* use the supported MiniMax speech endpoint ([17ad7a0](https://github.com/forbiddenlink/pollyglot/commit/17ad7a07dd53f0711c6e1b33b7312342993a960d))
* validate preview origins exactly before authenticated test requests ([e64f251](https://github.com/forbiddenlink/pollyglot/commit/e64f251a240b1b5934e9f5210b226ed4841032ad))

## [1.1.1](https://github.com/forbiddenlink/pollyglot/compare/v1.1.0...v1.1.1) (2026-09-02)


### Bug Fixes

* **ci:** let pnpm/action-setup read the version from packageManager ([14ab08f](https://github.com/forbiddenlink/pollyglot/commit/14ab08f9c7bfe52b693bb1b5970c918939cbb577))
* **deps:** give every resolution override an upper bound ([3f9dc5f](https://github.com/forbiddenlink/pollyglot/commit/3f9dc5fca2a33d23d964368b5d2ef662841b8717))

## [1.1.0](https://github.com/forbiddenlink/pollyglot/compare/v1.0.1...v1.1.0) (2026-09-01)


### Features

* Magica server TTS with browser-voice fallback ([6ce9c02](https://github.com/forbiddenlink/pollyglot/commit/6ce9c02361c05fa5abda382591007558aa984d2a))


### Bug Fixes

* **build:** resync lockfile with the pnpm overrides block ([6c349e5](https://github.com/forbiddenlink/pollyglot/commit/6c349e5a6dfd1f6d51c2fb7a4f380f874ba57802))

## [1.0.1](https://github.com/forbiddenlink/pollyglot/compare/v1.0.0...v1.0.1) (2026-08-29)


### Bug Fixes

* **deps:** move resolution overrides to package.json and add missing patches ([#46](https://github.com/forbiddenlink/pollyglot/issues/46)) ([531f3ff](https://github.com/forbiddenlink/pollyglot/commit/531f3fffe347758b032f8353a36b2ba288ef1841))

## 1.0.0 (2026-08-16)


### Features

* fluency-journey visual layer ([fa36450](https://github.com/forbiddenlink/pollyglot/commit/fa3645050e907ec06b19dbbfd2db6a8a29f402fb))
* re-apply fluency-journey visual layer with overflow hardening ([44b2982](https://github.com/forbiddenlink/pollyglot/commit/44b2982431dda89c6bcfd2ba2fcf235c6c3ce8c0))


### Bug Fixes

* add required maxDuration to TriggerConfig ([23f3ef5](https://github.com/forbiddenlink/pollyglot/commit/23f3ef55df3ab16c525871ee3dbd8a6690a35a7e))
* cap cookie override below v2 to prevent @supabase/ssr build break ([a7da7b3](https://github.com/forbiddenlink/pollyglot/commit/a7da7b3eb96cb9083d42098675fb60096b4d816b))
* clamp .container overflow-x to stop history-sidebar bleed ([2cd4ddc](https://github.com/forbiddenlink/pollyglot/commit/2cd4ddcd617351fd24f1997970ed4c10e1eeff72))
* harden fluency-journey overflow edges ([0f33265](https://github.com/forbiddenlink/pollyglot/commit/0f33265db66afdfe2496ba2733d6aa8fe47b687b))
* migrate pnpm overrides to pnpm-workspace.yaml ([19d03e0](https://github.com/forbiddenlink/pollyglot/commit/19d03e041f54991c6dde676739c34c2f8bfe9e4e))
* Move API to /api folder, remove vercel.json, let Vercel handle routing ([0e1f299](https://github.com/forbiddenlink/pollyglot/commit/0e1f2993c5a92aa0f458746cf941968e6538395a))
* patch 4 security vulnerabilities ([4670443](https://github.com/forbiddenlink/pollyglot/commit/4670443fc5280faa75b2cbadf2161c79b063ab1c))
* remove /api prefix from alternatives route ([36d3474](https://github.com/forbiddenlink/pollyglot/commit/36d34744bf66d1ee6d3e190fa55948638b04a6a7))
* sec sweep v3 tier 2 - pin next/protobufjs/uuid ([#8](https://github.com/forbiddenlink/pollyglot/issues/8)) ([12bba5f](https://github.com/forbiddenlink/pollyglot/commit/12bba5fa7ec068198a8175690ac0e2794cbfb1e6))
* **security:** pin transitive deps to patched versions (Dependabot high alerts) ([8e09eb2](https://github.com/forbiddenlink/pollyglot/commit/8e09eb26df21b1c8599b360da4f62068d737b007))
* Use rewrites for root path ([ceacc62](https://github.com/forbiddenlink/pollyglot/commit/ceacc62abdbff8f6a9ab00631753d34a2f7d2da1))
