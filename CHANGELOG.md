# [4.0.0](https://github.com/shepherd-tools/shepherd/compare/v3.3.0...v4.0.0) (2026-12-30)


* feat!: require Node 22 and upgrade Jest ([ba95f73](https://github.com/shepherd-tools/shepherd/commit/ba95f7329b881077b4e0f61dc9f70e171c207468))


### BREAKING CHANGES

* Node.js versions below 22 are no longer supported.

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>

# [3.3.0](https://github.com/shepherd-tools/shepherd/compare/v3.2.0...v3.3.0) (2026-12-30)


### Features

* **test:** add authenticated GitHub workflow tests ([6308d58](https://github.com/shepherd-tools/shepherd/commit/6308d585f09f1d615b03469afe24642b59fa0837))

# [3.2.0](https://github.com/shepherd-tools/shepherd/compare/v3.1.0...v3.2.0) (2025-10-19)


### Features

* **build:** drop node v18 support, add node v24 ([73d3170](https://github.com/shepherd-tools/shepherd/commit/73d31707e9f42cacaf005f9ae2b2a648ecf3d4de))

# [4.0.0](https://github.com/shepherd-tools/shepherd/compare/v3.1.0...v4.0.0) (2025-10-19)


### Bug Fixes

* **npm:** publish ([5a1487a](https://github.com/shepherd-tools/shepherd/commit/5a1487af27a176303c952a2e43d8e31b8334ea47))

# [4.0.0](https://github.com/shepherd-tools/shepherd/compare/v3.1.0...v4.0.0) (2025-10-19)

# [3.1.0](https://github.com/shepherd-tools/shepherd/compare/v3.0.0...v3.1.0) (2025-10-02)


### Features

* **transfer:** transfer shepherd to shepherd-tools org ([28a8e32](https://github.com/shepherd-tools/shepherd/commit/28a8e320423b96e00e5a690b2b6a1f0a8658b483))

# [3.0.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.6.2...v3.0.0) (2025-08-24)


### Bug Fixes

* **test:** updated tests ([b5439d5](https://github.com/NerdWalletOSS/shepherd/commit/b5439d576c92304bd6645a26b0d69d2ead33bc72))
* **unit-test:** github url ([1d781de](https://github.com/NerdWalletOSS/shepherd/commit/1d781de6a4573f6ba526447a37713dc0465038f7))
* **v3:** lodash errors and e2e tests ([f137e73](https://github.com/NerdWalletOSS/shepherd/commit/f137e73c08394b6a465a13ff122784f706125ca6))


### Features

* **async/await:** update commands ([e9d9057](https://github.com/NerdWalletOSS/shepherd/commit/e9d90570c25a67519ea5865410204639ca356bc2))
* create and list issues ([80ed7e2](https://github.com/NerdWalletOSS/shepherd/commit/80ed7e2570438bef46e69a53bf8b978d6cfcd407))
* **issue:** added should_create_issue ([4601058](https://github.com/NerdWalletOSS/shepherd/commit/46010583b1be081ffb154166a38f7781f1298675))

## [2.6.2](https://github.com/NerdWalletOSS/shepherd/compare/v2.6.1...v2.6.2) (2025-08-24)


### Bug Fixes

* **defaultBranch:** use SHEPHERD_BASE_BRANCH if set 👨‍🔧 ([a6bc9e9](https://github.com/NerdWalletOSS/shepherd/commit/a6bc9e9558b69baca6f07b8da818d8abe076f6ba))
* **env-vars:** SHEPHERD_BASE_BRANCH var fix ([c47db64](https://github.com/NerdWalletOSS/shepherd/commit/c47db64df17bf9100534b7f02216e3b0b7eca36e))

## [2.6.1](https://github.com/NerdWalletOSS/shepherd/compare/v2.6.0...v2.6.1) (2024-10-05)


### Bug Fixes

* **logging:** remove excess logging ([#851](https://github.com/NerdWalletOSS/shepherd/issues/851)) ([3402417](https://github.com/NerdWalletOSS/shepherd/commit/340241729d84a2bb8527380ea8b5da012c5bca66))

# [2.6.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.5.0...v2.6.0) (2024-10-03)


### Features

* **auth:** add support for https protocol ([#748](https://github.com/NerdWalletOSS/shepherd/issues/748)) ([#847](https://github.com/NerdWalletOSS/shepherd/issues/847)) ([c0e0596](https://github.com/NerdWalletOSS/shepherd/commit/c0e0596cbc74cf12351587ae471f7962f73941b6))

# [2.5.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.4.4...v2.5.0) (2024-02-04)


### Features

* **install:** migrate from yarn to npm ([#692](https://github.com/NerdWalletOSS/shepherd/issues/692)) ([dc6e2be](https://github.com/NerdWalletOSS/shepherd/commit/dc6e2bebae06aa842ae53289358d14e4be11d922))

## [2.4.4](https://github.com/NerdWalletOSS/shepherd/compare/v2.4.3...v2.4.4) (2024-02-03)


### Bug Fixes

* **github-enterprise:** configure gh enterprise full url via env var ([#683](https://github.com/NerdWalletOSS/shepherd/issues/683)) ([6be3fe3](https://github.com/NerdWalletOSS/shepherd/commit/6be3fe3115b3a1f136918cc2a25f75e9d9abf3d2))

## [2.4.3](https://github.com/NerdWalletOSS/shepherd/compare/v2.4.2...v2.4.3) (2024-01-30)


### Bug Fixes

* **ci/cd:** sync tag and package version ([#680](https://github.com/NerdWalletOSS/shepherd/issues/680)) ([87cce90](https://github.com/NerdWalletOSS/shepherd/commit/87cce90082af7034c2eeebca2266e62cb591d6f4))

## [2.4.2](https://github.com/NerdWalletOSS/shepherd/compare/v2.4.1...v2.4.2) (2024-01-20)


### Bug Fixes

* **release:** update release branch ([#662](https://github.com/NerdWalletOSS/shepherd/issues/662)) ([c8febc1](https://github.com/NerdWalletOSS/shepherd/commit/c8febc1dc7f38c0e9d44ab31e161546bca941e09))

## [2.4.1](https://github.com/NerdWalletOSS/shepherd/compare/v2.4.0...v2.4.1) (2024-01-17)


### Bug Fixes

* **logo:** path ([#655](https://github.com/NerdWalletOSS/shepherd/issues/655)) ([b48192f](https://github.com/NerdWalletOSS/shepherd/commit/b48192f74f48a562d8cdc3e31007d41c76a38e7b))

# [2.4.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.3.2...v2.4.0) (2024-01-17)


### Features

* **logo:** update shepherd logo ([#654](https://github.com/NerdWalletOSS/shepherd/issues/654)) ([d24bec2](https://github.com/NerdWalletOSS/shepherd/commit/d24bec2470d4dc686c1a3bceb8aba93b9fc3d5e6))

## [2.3.2](https://github.com/NerdWalletOSS/shepherd/compare/v2.3.1...v2.3.2) (2024-01-14)


### Bug Fixes

* **yarn:** update yarn lock file ([#650](https://github.com/NerdWalletOSS/shepherd/issues/650)) ([07058ce](https://github.com/NerdWalletOSS/shepherd/commit/07058ce31c103136a471ffb3213f7d13023e0fbd))

## [2.3.1](https://github.com/NerdWalletOSS/shepherd/compare/v2.3.0...v2.3.1) (2024-01-12)


### Bug Fixes

* **semantic-release,docs:** add commit-analyzer conventionalcommmits preset module ([#647](https://github.com/NerdWalletOSS/shepherd/issues/647)) ([967471f](https://github.com/NerdWalletOSS/shepherd/commit/967471f51411b928265884b4323afc28e50c090e))

# [2.3.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.2.2...v2.3.0) (2024-01-11)


### Features

* added options to create pr from fork to upstream ([#633](https://github.com/NerdWalletOSS/shepherd/issues/633)) ([e4bfe64](https://github.com/NerdWalletOSS/shepherd/commit/e4bfe641030f998d5bd6c9f41e0b841c01ad96cc))

## [2.2.2](https://github.com/NerdWalletOSS/shepherd/compare/v2.2.1...v2.2.2) (2024-01-10)


### Bug Fixes

* **prettier:** ignore CHANGELOG.md file when running prettier ([#638](https://github.com/NerdWalletOSS/shepherd/issues/638)) ([fb30ff7](https://github.com/NerdWalletOSS/shepherd/commit/fb30ff7b8dc94cdecc4aa9c7779a68f790e211da))

## [2.2.1](https://github.com/NerdWalletOSS/shepherd/compare/v2.2.0...v2.2.1) (2024-01-10)


### Bug Fixes

* **lint:** ignore linting on CHANGELOG.md file ([#637](https://github.com/NerdWalletOSS/shepherd/issues/637)) ([bac588f](https://github.com/NerdWalletOSS/shepherd/commit/bac588fb2f82c4fc6afaeef0e694b08201760d45))

# [2.2.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.1.0...v2.2.0) (2024-01-09)

### Features

- **gh-enterprise:** Add support for github enterprise servers ([#631](https://github.com/NerdWalletOSS/shepherd/issues/631)) ([509fe75](https://github.com/NerdWalletOSS/shepherd/commit/509fe75d4e41a2a8b47c89964e8cb2933fb3d077))

# [2.1.0](https://github.com/NerdWalletOSS/shepherd/compare/v2.0.1...v2.1.0) (2023-10-03)

### Features

- **workflow:** use semantic-pr-check in favor of semantic pull request app ([#622](https://github.com/NerdWalletOSS/shepherd/issues/622)) ([e780137](https://github.com/NerdWalletOSS/shepherd/commit/e780137e184172d540066b196e1fdec25e999042))

## [2.0.1](https://github.com/NerdWalletOSS/shepherd/compare/v2.0.0...v2.0.1) (2023-10-03)

### Bug Fixes

- **lockfiles:** add lock files. ([#619](https://github.com/NerdWalletOSS/shepherd/issues/619)) ([ea27c42](https://github.com/NerdWalletOSS/shepherd/commit/ea27c4204d82ea07ece587f021c81dd65d1f5166))

# [2.0.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.16.0...v2.0.0) (2023-10-02)

### Bug Fixes

- **token:** update token name. ([#614](https://github.com/NerdWalletOSS/shepherd/issues/614)) ([70a52cd](https://github.com/NerdWalletOSS/shepherd/commit/70a52cd17571656001e45f681a45f145cb6565f5))

- BREAKING CHANGE: substantial dep mgmt effort - drop support for EOL Node versions (#613) ([4329f31](https://github.com/NerdWalletOSS/shepherd/commit/4329f316a6809e4b40ab6b0ba0344ee99f6b7d93)), closes [#613](https://github.com/NerdWalletOSS/shepherd/issues/613)

### BREAKING CHANGES

- substantial dep mgmt effort - drop support for Node v12, 14, 16

- 2.0.0

# [1.16.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.5...v1.16.0) (2021-12-03)

### Bug Fixes

- Use custom GitHub token to bypass branch protection ([#565](https://github.com/NerdWalletOSS/shepherd/issues/565)) ([2c17503](https://github.com/NerdWalletOSS/shepherd/commit/2c17503e0721d2dc2c7c34fcba1c89b581b7c0d3))

### Features

- Exclude archived repos when using code search ([#564](https://github.com/NerdWalletOSS/shepherd/issues/564)) ([ec4fa27](https://github.com/NerdWalletOSS/shepherd/commit/ec4fa27b769b9357166cce149e5ce7d268ed764f))
- GitHub request throttling ([#551](https://github.com/NerdWalletOSS/shepherd/issues/551)) ([b93d30e](https://github.com/NerdWalletOSS/shepherd/commit/b93d30e7d1811118e603a9529e5fde0ccb66bda6))

## [1.15.5](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.4...v1.15.5) (2021-10-01)

### Bug Fixes

- Make semantic-release commit the updated package.json files ([#504](https://github.com/NerdWalletOSS/shepherd/issues/504)) ([afe9537](https://github.com/NerdWalletOSS/shepherd/commit/afe9537c5c39b192a7ccc6c082bd85e1788d6df8)), closes [/github.com/semantic-release/semantic-release/issues/1593#issuecomment-656866839](https://github.com//github.com/semantic-release/semantic-release/issues/1593/issues/issuecomment-656866839)

## [1.15.4](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.3...v1.15.4) (2021-10-01)

### Bug Fixes

- Remove engines block from Renovate config ([#505](https://github.com/NerdWalletOSS/shepherd/issues/505)) ([351b095](https://github.com/NerdWalletOSS/shepherd/commit/351b095ea0ec1ea995978f543c977fbd48f9b02c))

## [1.15.3](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.2...v1.15.3) (2021-10-01)

### Bug Fixes

- Remove space from .eslintignore filename ([#506](https://github.com/NerdWalletOSS/shepherd/issues/506)) ([49e0510](https://github.com/NerdWalletOSS/shepherd/commit/49e0510509c0926ba201146ab0ca6ca1a8a6eb78))

## [1.15.2](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.1...v1.15.2) (2021-10-01)

## [1.15.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.15.0...v1.15.1) (2021-09-10)

### Bug Fixes

- **deps:** update dependency lodash to v4.17.21 ([#421](https://github.com/NerdWalletOSS/shepherd/issues/421)) ([ca620fe](https://github.com/NerdWalletOSS/shepherd/commit/ca620fe3484d43edb9550a9d56a59908e312db17))

# [1.15.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.14.2...v1.15.0) (2021-09-09)

### Features

- Use the retry plugin for octokit ([#492](https://github.com/NerdWalletOSS/shepherd/issues/492)) ([278709d](https://github.com/NerdWalletOSS/shepherd/commit/278709df88927c16649e8f8eb604b2d989c1934d))

## [1.14.2](https://github.com/NerdWalletOSS/shepherd/compare/v1.14.1...v1.14.2) (2021-09-09)

### Bug Fixes

- checkout and setup-node action versions. ([7ddc850](https://github.com/NerdWalletOSS/shepherd/commit/7ddc850e61b02e76705d857291adefd82fa0c2d6))

## [1.14.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.14.0...v1.14.1) (2021-03-08)

### Bug Fixes

- drop deprecated silent() from simple-git ([#445](https://github.com/NerdWalletOSS/shepherd/issues/445)) ([8ce510e](https://github.com/NerdWalletOSS/shepherd/commit/8ce510e0585d5e5aba666603fee101b4dbde7b72))

# [1.14.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.13.1...v1.14.0) (2021-02-11)

### Features

- add github service ([#377](https://github.com/NerdWalletOSS/shepherd/issues/377)) ([7bbd54a](https://github.com/NerdWalletOSS/shepherd/commit/7bbd54a40666ede0b45f8e247fad1a0a0f65cf2a))

## [1.13.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.13.0...v1.13.1) (2021-01-18)

### Bug Fixes

- **deps:** update dependency ora to v5 ([#227](https://github.com/NerdWalletOSS/shepherd/issues/227)) ([596c6e6](https://github.com/NerdWalletOSS/shepherd/commit/596c6e6f846b23ae78a376630958cd2f32ac3f0d))

# [1.13.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.12.0...v1.13.0) (2021-01-14)

### Features

- update octokit ([#360](https://github.com/NerdWalletOSS/shepherd/issues/360)) ([5604e4f](https://github.com/NerdWalletOSS/shepherd/commit/5604e4fa25f2ef23eab4beaf32d97af1941bc7ab))

# [1.12.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.11.0...v1.12.0) (2021-01-08)

### Features

- enable searching for repositories with Github adapter ([#353](https://github.com/NerdWalletOSS/shepherd/issues/353)) ([fd47f96](https://github.com/NerdWalletOSS/shepherd/commit/fd47f962df2531aca05eea3d9ce2d0617d93d53c))

# [1.11.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.10.1...v1.11.0) (2020-12-03)

### Features

- exclude archived repos when fetching repos by org ([#323](https://github.com/NerdWalletOSS/shepherd/issues/323)) ([dea1159](https://github.com/NerdWalletOSS/shepherd/commit/dea1159bc7f2abcc179b173959abe01f149685ac))

## [1.10.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.10.0...v1.10.1) (2020-08-31)

### Bug Fixes

- **deps:** update dependency commander to v6.1.0 ([#240](https://github.com/NerdWalletOSS/shepherd/issues/240)) ([98cc133](https://github.com/NerdWalletOSS/shepherd/commit/98cc133c38da894877140646c2502e3f67d4feaa))

# [1.10.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.9.4...v1.10.0) (2020-08-14)

### Features

- migrate from tslint to eslint. ([#214](https://github.com/NerdWalletOSS/shepherd/issues/214)) ([866eeae](https://github.com/NerdWalletOSS/shepherd/commit/866eeaea29a7dc985d8b6e2c442327d091b7814b))

## [1.9.4](https://github.com/NerdWalletOSS/shepherd/compare/v1.9.3...v1.9.4) (2020-08-13)

### Bug Fixes

- suffix [shepherd] to not break semantic commit ([#228](https://github.com/NerdWalletOSS/shepherd/issues/228)) ([85f5cca](https://github.com/NerdWalletOSS/shepherd/commit/85f5cca789cb19612c79290d37baf2c074829b04))

## [1.9.3](https://github.com/NerdWalletOSS/shepherd/compare/v1.9.2...v1.9.3) (2020-07-22)

### Bug Fixes

- **deps:** update dependency simple-git to v2.14.0 ([#216](https://github.com/NerdWalletOSS/shepherd/issues/216)) ([989987a](https://github.com/NerdWalletOSS/shepherd/commit/989987a5e2fc0627c1f3018aedf34fc7936c535b))

## [1.9.2](https://github.com/NerdWalletOSS/shepherd/compare/v1.9.1...v1.9.2) (2020-07-20)

### Bug Fixes

- **deps:** update dependency commander to v6 ([#211](https://github.com/NerdWalletOSS/shepherd/issues/211)) ([b38bcb4](https://github.com/NerdWalletOSS/shepherd/commit/b38bcb471d3cfee82a455f20fc7f4fae65a15bbb))

## [1.9.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.9.0...v1.9.1) (2020-07-20)

# [1.9.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.5...v1.9.0) (2020-07-20)

### Features

- add version command. ([f822b4b](https://github.com/NerdWalletOSS/shepherd/commit/f822b4b1bff1a7bac2e9a3fff9b7443af9cc4213))

## [1.8.5](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.4...v1.8.5) (2020-07-19)

### Bug Fixes

- supportPolicy. ([c4d469c](https://github.com/NerdWalletOSS/shepherd/commit/c4d469ccb8b0a337e6ac0d73ba594d9581912758))

## [1.8.4](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.3...v1.8.4) (2020-07-19)

### Bug Fixes

- tslint errors. ([e6e0270](https://github.com/NerdWalletOSS/shepherd/commit/e6e027048e5e478862341ad9a9deda19b2684d1c))

## [1.8.3](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.2...v1.8.3) (2020-07-19)

### Bug Fixes

- **deps:** update dependency lodash to v4.17.19 ([#198](https://github.com/NerdWalletOSS/shepherd/issues/198)) ([f17ab8c](https://github.com/NerdWalletOSS/shepherd/commit/f17ab8c1c0faad0c587856a3249e272df2ee8838))

## [1.8.2](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.1...v1.8.2) (2020-07-19)

### Bug Fixes

- **deps:** update dependency ora to v4.0.5 ([#200](https://github.com/NerdWalletOSS/shepherd/issues/200)) ([3aa79a7](https://github.com/NerdWalletOSS/shepherd/commit/3aa79a79ad4433e2053b265c58467c905eb0b5bd))

## [1.8.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.8.0...v1.8.1) (2020-05-28)

### Bug Fixes

- use case-insensitive compare for repo names ([#192](https://github.com/NerdWalletOSS/shepherd/issues/192)) ([a9ada15](https://github.com/NerdWalletOSS/shepherd/commit/a9ada15c71509ecb087f52b2de2f1db66de86c33))

# [1.8.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.7.2...v1.8.0) (2020-05-04)

### Features

- add renovate & remove dependabot. ([#171](https://github.com/NerdWalletOSS/shepherd/issues/171)) ([34adafb](https://github.com/NerdWalletOSS/shepherd/commit/34adafb74409f8395f574073b4a7538aaad2679b))

## [1.7.2](https://github.com/NerdWalletOSS/shepherd/compare/v1.7.1...v1.7.2) (2020-04-18)

### Bug Fixes

- github security alerts. ([#146](https://github.com/NerdWalletOSS/shepherd/issues/146)) ([457018f](https://github.com/NerdWalletOSS/shepherd/commit/457018f12bd7bc97c8b648299a0aabda72bf5669))

## [1.7.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.7.0...v1.7.1) (2020-04-10)

# [1.7.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.6.1...v1.7.0) (2020-04-10)

### Features

- semantic-release config ([#135](https://github.com/NerdWalletOSS/shepherd/issues/135)) ([634a293](https://github.com/NerdWalletOSS/shepherd/commit/634a29371fbf22b2a9302916156eb39d59ebbd42))

## [1.6.1](https://github.com/NerdWalletOSS/shepherd/compare/v1.6.0...v1.6.1) (2020-04-10)

### Bug Fixes

- spacing. ([#123](https://github.com/NerdWalletOSS/shepherd/issues/123)) ([7a7ab11](https://github.com/NerdWalletOSS/shepherd/commit/7a7ab113b249f4f0fcf3b8f853829d699a306236))

# [1.6.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.5.0...v1.6.0) (2020-04-10)

### Features

- add dependabot config file. ([#121](https://github.com/NerdWalletOSS/shepherd/issues/121)) ([c201490](https://github.com/NerdWalletOSS/shepherd/commit/c201490ca293967517bd8f7d99eccb8c3bd11027))

# [1.5.0](https://github.com/NerdWalletOSS/shepherd/compare/v1.4.2...v1.5.0) (2020-04-09)

### Bug Fixes

- missing packages. ([#115](https://github.com/NerdWalletOSS/shepherd/issues/115)) ([7ace184](https://github.com/NerdWalletOSS/shepherd/commit/7ace184dfa116ebcb9dce2d99b50a60bbd659f30))

### Features

- add semantic release. ([#114](https://github.com/NerdWalletOSS/shepherd/issues/114)) ([4d41c4f](https://github.com/NerdWalletOSS/shepherd/commit/4d41c4f6625125a258fca2e1aa3bfa4c9df543f4))

# Changelog

When new features, bug fixes, and so on are added to Shepherd, there should be a corresponding entry made in the changelog under the _[Upcoming]_ header.

## [Upcoming]

-

## v1.4.2

- Updated dependencies
- Dropped support for Node 6

## v1.4.1

- Updated dependencies

## v1.4.0

- Add adapter specific environment variables for all steps run after `checkout`.
- Add `SHEPHERD_BASE_BRANCH` environment variable for all steps run after `checkout`.
- Add magenta highlighting to merged PRs

## v1.3.0

- Throw a clearer error when there are no Github credentials found
- Fix an import of a dependency that uses `../../node_modules`

## v1.2.0

- GitHub adapter: add ability to checkout all of an organizations repos

## v1.1.0

- Use shallow git clones
- Always log stderr of hooks

## v1.0.2

- Fix for issue hitting GitHub rate limiting when operating on very large result sets by abiding by
  the retry-after response header on failure

## v1.0.1

- Fix commit check logic when checking for non-Shepherd commits

## v1.0.0

- Initial public release to npm :tada:
