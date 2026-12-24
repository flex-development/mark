## [mark-parser@1.0.0-alpha.27](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.26...mark-parser@1.0.0-alpha.27) (2026-12-24)

### ⚠ BREAKING CHANGES

- **ecosystem:** rename `ast` subdomains to `tree`
- **parser:** review
- **factory-markers:** review
- **mark:** review

### :package: Build

- [[`08ef8e9`](https://github.com/flex-development/mark/commit/08ef8e93ee9f0d238135940c7ed102badfb64135)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.5 to 0.18.6 ([#247](https://github.com/flex-development/mark/issues/247))
- [[`0976877`](https://github.com/flex-development/mark/commit/0976877d16404133f1653904a96b111e84bd2073)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 8.75.0 to 8.76.0 ([#267](https://github.com/flex-development/mark/issues/267))
- [[`cf0a265`](https://github.com/flex-development/mark/commit/cf0a265927934ce1ed19538f9b570369bdff99a5)] **deps-dev:** Bump @typescript-eslint/parser from 8.75.0 to 8.76.0 ([#268](https://github.com/flex-development/mark/issues/268))
- [[`e9e44f1`](https://github.com/flex-development/mark/commit/e9e44f1e68945459ff70d056a51db84aac0fe78f)] **deps-dev:** Bump dprint from 0.66.3 to 0.67.1 ([#249](https://github.com/flex-development/mark/issues/249))
- [[`6e9196e`](https://github.com/flex-development/mark/commit/6e9196ef22eae24f1ae381450f6192ea83acb611)] **deps-dev:** bump dprint from 0.67.1 to 0.67.2
- [[`cff5201`](https://github.com/flex-development/mark/commit/cff5201471b1c79619684bcccc06d372f4de4b82)] **deps-dev:** Bump rollup from 4.70.2 to 4.71.0 in the rollup group ([#265](https://github.com/flex-development/mark/issues/265))
- [[`43d7db1`](https://github.com/flex-development/mark/commit/43d7db119b2d4292896025e30baab81e9e0194e3)] **deps-dev:** bump rollup from 5.1.0 to 5.2.1
- [[`60d62cd`](https://github.com/flex-development/mark/commit/60d62cdb09ab32c541a97866834ff2dcc182c0e0)] **deps-dev:** bump the [@typescript-eslint](https://github.com/typescript-eslint) group with 2 updates
- [[`3f1acfa`](https://github.com/flex-development/mark/commit/3f1acfaa4cd17619987d25a5413bd6c65ed98fe7)] **deps-dev:** Bump tsx from 4.23.15 to 4.23.16 ([#248](https://github.com/flex-development/mark/issues/248))
- [[`b8bf395`](https://github.com/flex-development/mark/commit/b8bf395274886a44236dddff02fc307f152c6c98)] **deps-dev:** Bump vite from 8.4.2 to 8.4.3 ([#266](https://github.com/flex-development/mark/issues/266))
- [[`ba3b696`](https://github.com/flex-development/mark/commit/ba3b696a4381dbf8a95eb1e09a1686116fbcc539)] **deps-dev:** bump vite from 8.4.4 to 8.4.6

### :robot: Continuous Integration

- [[`9fb734a`](https://github.com/flex-development/mark/commit/9fb734a359014e48ffdc28267a7d2eac63dabcc0)] **deps:** bump actions/create-github-app-token from 3.4.0 to 3.5.0

### :pencil: Documentation

- [[`bbd6511`](https://github.com/flex-development/mark/commit/bbd6511374cc15952dc4560dee26b5776c1112ad)] review
- [[`9d9961c`](https://github.com/flex-development/mark/commit/9d9961cc39bcb094ce315e76c3379a3852a39bb7)] review contributing guide
- [[`2ada586`](https://github.com/flex-development/mark/commit/2ada5865ecbe7054c5d828f1d431cd9778ea0c88)] **factory-identifier:** review
- [[`cb3b6a8`](https://github.com/flex-development/mark/commit/cb3b6a8b923bdcc38c1d58ef3da264b169e4f38a)] **mark:** review
- [[`30fb8cf`](https://github.com/flex-development/mark/commit/30fb8cfd2ff04f00979cd5a22879e682018d8bf3)] **util-chunked:** review
- [[`28fedd7`](https://github.com/flex-development/mark/commit/28fedd70eabc65b458a8dc744a2b29893c3780c4)] **util-combine-extensions:** review
- [[`d64fcfd`](https://github.com/flex-development/mark/commit/d64fcfd6837157cbcc4e713c17ee3c0e6090e359)] **util-decode:** review
- [[`a97dceb`](https://github.com/flex-development/mark/commit/a97dcebe1226c2402578995dcb30bfade48fcd1e)] **util-resolve-all:** review
- [[`91222bb`](https://github.com/flex-development/mark/commit/91222bb20c148a98d364f30b8a987e9011c95e6a)] **util-subtokenize:** review
- [[`205de5e`](https://github.com/flex-development/mark/commit/205de5e8b0b6ed6fa537247dcf4fadd43f97caec)] **util-symbol:** review

### :sparkles: Features

- [[`20467b4`](https://github.com/flex-development/mark/commit/20467b4e43c20ab03c05ebff9adaacec6e9c3dc4)] **util-character:** [types] `HorizontalTab`
- [[`8690f6a`](https://github.com/flex-development/mark/commit/8690f6a03c32ef34e70f6cdd8baec0ee1a1966bc)] **util-symbol:** [`constants`] `addConstructAfter`, `addConstructBefore`
- [[`363e897`](https://github.com/flex-development/mark/commit/363e897052951938635a14715efc50c28440c368)] **util-symbol:** [`constants`] `extensionFieldDisable`, `extensionFieldSettings`
- [[`950be17`](https://github.com/flex-development/mark/commit/950be17cb3be34f258610433e88f9bc7b9fc55de)] **util-symbol:** [`constants`] `numericBaseDecimal`, `numericBaseHexadecimal`

### :bug: Fixes

- [[`bcfe552`](https://github.com/flex-development/mark/commit/bcfe552c88ce9d2fcce4bf0393e20e27198d0a7f)] **examples:** fix project references in `tsconfig.build.json`
- [[`1c8bb82`](https://github.com/flex-development/mark/commit/1c8bb821d8d6195c498842a97e1a0c9af5fb7f90)] **util-chunked:** preserve splice semantics for large arrays
- [[`e4eff4c`](https://github.com/flex-development/mark/commit/e4eff4c40704f9d4fe47553cf75c92ff4f6f6139)] **util-combine-extensions:** preserve nested fields when merging
- [[`f2ad7fc`](https://github.com/flex-development/mark/commit/f2ad7fcf66c5f2f1b6f9516b0bda708896d1dbd0)] **util-decode:** preserve encoding when decoding collections

### :house_with_garden: Housekeeping

- [[`d065f65`](https://github.com/flex-development/mark/commit/d065f6540dcfb5ced7f1387372a8ebf71f658902)] **github:** update commit scopes

### :fire: Performance Improvements

- [[`0d32885`](https://github.com/flex-development/mark/commit/0d328857df84658595fd9fde98491ce20d2d219e)] **util-resolve-all:** use `WeakSet`

### :mechanical_arm: Refactors

- [[`cd76d9e`](https://github.com/flex-development/mark/commit/cd76d9e5c1baa261e9a51a90ce2cbe596691f03b)] **compiler:** review
- [[`03e017b`](https://github.com/flex-development/mark/commit/03e017b8853127ca9fc76e14cf8a89f7705a51b0)] **ecosystem:** rename `ast` subdomains to `tree`
- [[`450daf1`](https://github.com/flex-development/mark/commit/450daf1eb6dab18e6d0659c7052f34f641da6fe1)] **factory-markers:** review
- [[`321a6fb`](https://github.com/flex-development/mark/commit/321a6fb6c7609d610469f31100edd5e345e69771)] **factory-space:** review
- [[`c3517b8`](https://github.com/flex-development/mark/commit/c3517b803649b6481dceb2c9c4191a9edd5f1306)] **parser:** review
- [[`66ba286`](https://github.com/flex-development/mark/commit/66ba2866c4fa1e64f276b86f9c6141ea39697e9d)] **record-escapes:** review
- [[`374c1cb`](https://github.com/flex-development/mark/commit/374c1cb5b72c431ffd859c0472033318d792e4d5)] **util-character:** review
- [[`b51b914`](https://github.com/flex-development/mark/commit/b51b914c825f4cb95bb205dafa162d5efebe0c86)] **util-combine-extensions:** use `constants`
- [[`69aae5a`](https://github.com/flex-development/mark/commit/69aae5a3ba01029c0ed064781a9034566c001346)] **util-serialize:** review
- [[`aab81ce`](https://github.com/flex-development/mark/commit/aab81ce590f4c63ca4308c6db2ef8236da076725)] **util-symbol:** [`tt`] re-add `eoc`

## [mark-parser@1.0.0-alpha.26](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.25...mark-parser@1.0.0-alpha.26) (2026-12-16)

### :package: Build

- [[`79de447`](https://github.com/flex-development/mark/commit/79de447ba0477db2e57525090f75daac02fc0f92)] **deps-dev:** Bump @types/node from 26.6.11 to 26.6.12 ([#244](https://github.com/flex-development/mark/issues/244))
- [[`a0e09bc`](https://github.com/flex-development/mark/commit/a0e09bce1e14d0b1ac47773c2e1d03ac1cf9f373)] **deps-dev:** Bump dprint from 0.66.2 to 0.66.3 ([#245](https://github.com/flex-development/mark/issues/245))
- [[`b5f92da`](https://github.com/flex-development/mark/commit/b5f92daaededff585e9e4ee64a61057a335841b4)] **deps-dev:** Bump rolldown from 1.4.0 to 1.5.0 ([#243](https://github.com/flex-development/mark/issues/243))
- [[`01be714`](https://github.com/flex-development/mark/commit/01be714474efd3f85f1bf4896ae13b469f8bad0a)] **deps-dev:** Bump the rollup group across 1 directory with 2 updates ([#242](https://github.com/flex-development/mark/issues/242))

### :robot: Continuous Integration

- [[`d57ffa5`](https://github.com/flex-development/mark/commit/d57ffa54895078d25a5c37c61bb6663a3e8055cf)] **deps:** Bump streetsidesoftware/cspell-action from 9.3.0 to 10.0.0 ([#241](https://github.com/flex-development/mark/issues/241))

### :sparkles: Features

- [[`e0915bd`](https://github.com/flex-development/mark/commit/e0915bdd503977ee6c3c7d170220dcc31c0c36d0)] **types:** `EffectorsMap`, `Effectors`

### :white_check_mark: Testing

- [[`88e7853`](https://github.com/flex-development/mark/commit/88e7853c9d34d05d3e499bf77cde4341c826bb13)] **examples:** `docmark`

## [mark-parser@1.0.0-alpha.25](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.24...mark-parser@1.0.0-alpha.25) (2026-12-13)

### :package: Build

- [[`4a977db`](https://github.com/flex-development/mark/commit/4a977db016dcdf9b08a8d244d2e32c4c2c37e6e0)] **deps-dev:** Bump vite from 8.4.1 to 8.4.2 ([#225](https://github.com/flex-development/mark/issues/225))

### :robot: Continuous Integration

- [[`3250954`](https://github.com/flex-development/mark/commit/3250954aec5866f3ed7d6134349b79d9386f50b3)] **deps:** Bump crazy-max/ghaction-import-gpg from 7.0.0 to 7.1.0 ([#224](https://github.com/flex-development/mark/issues/224))

### :house_with_garden: Housekeeping

- [[`fd36229`](https://github.com/flex-development/mark/commit/fd36229da179bf26279b92714c0fe47643140914)] [`codecov`] add missing components
- [[`fd7811b`](https://github.com/flex-development/mark/commit/fd7811bd51ac0d4730e4abaa7e0e86da448b3e66)] **types:** cleanup

### :white_check_mark: Testing

- [[`ad6234f`](https://github.com/flex-development/mark/commit/ad6234ff7652582bdecc6869605ee1aef7800352)] **examples:** `micromark`

## [mark-parser@1.0.0-alpha.24](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.23...mark-parser@1.0.0-alpha.24) (2026-12-08)

### ⚠ BREAKING CHANGES

- **examples:** `splat`
- **examples:** `jack`

### :robot: Continuous Integration

- [[`b7508e0`](https://github.com/flex-development/mark/commit/b7508e0073dc76592ecc39682f56d9515e811b75)] **deps:** Bump actions/add-to-project from 2.0.0 to 2.0.1 ([#188](https://github.com/flex-development/mark/issues/188))
- [[`f32e37f`](https://github.com/flex-development/mark/commit/f32e37f136f325c0fde57c80f27fd91115923e78)] **deps:** Bump actions/create-github-app-token from 3.3.0 to 3.4.0 ([#198](https://github.com/flex-development/mark/issues/198))
- [[`dc68882`](https://github.com/flex-development/mark/commit/dc6888211f7476e2c43d3e7725cf2025531e1cb1)] **deps:** Bump actions/setup-node from 7.1.0 to 7.2.0 ([#204](https://github.com/flex-development/mark/issues/204))
- [[`b6fb7ff`](https://github.com/flex-development/mark/commit/b6fb7ff281b121356f0e2c259f61c67850ac4662)] **deps:** Bump dprint/check from 2.5 to 2.7 ([#205](https://github.com/flex-development/mark/issues/205))
- [[`e9e3ea7`](https://github.com/flex-development/mark/commit/e9e3ea7a931004e49b5f80bbdfda87fd74dbf2ed)] **deps:** Bump streetsidesoftware/cspell-action from 9.2.0 to 9.3.0 ([#202](https://github.com/flex-development/mark/issues/202))

### :mechanical_arm: Refactors

- [[`51806e8`](https://github.com/flex-development/mark/commit/51806e8274a3c04dff18620636766873c64cf025)] skip application

### :white_check_mark: Testing

- [[`ec97a49`](https://github.com/flex-development/mark/commit/ec97a49858c6238c597508b569827c2f3d6f6ce7)] **examples:** `jack`
- [[`79ae6ee`](https://github.com/flex-development/mark/commit/79ae6ee6152255a94a2de17c4f93ad8278cd65b6)] **examples:** `splat`

## [mark-parser@1.0.0-alpha.23](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.22...mark-parser@1.0.0-alpha.23) (2026-11-07)

### :robot: Continuous Integration

- [[`8ed9078`](https://github.com/flex-development/mark/commit/8ed907858b7ba75c4ec2a06536ae6dbafae07e6b)] **workflows:** [`publish`] fix remove URL dependency resolution

## [mark-parser@1.0.0-alpha.22](https://github.com/flex-development/mark/compare/mark-parser@1.0.0-alpha.21...mark-parser@1.0.0-alpha.22) (2026-11-07)

### ⚠ BREAKING CHANGES

- `Extension#postprocess`, `Extension#preprocess`

### :sparkles: Features

- [[`eabd4cc`](https://github.com/flex-development/mark/commit/eabd4cc3963144118bf228378707747df3b12e68)] `factory-markers`, `factory-space`, `util-subtokenize`
- [[`968207b`](https://github.com/flex-development/mark/commit/968207b12e83f73f52cd7dd04778211300c1a94e)] `Extension#postprocess`, `Extension#preprocess`

## mark-parser@1.0.0-alpha.21 (2026-10-28)

### ⚠ BREAKING CHANGES

- **compile:** [`Preprocess`] allow `void` return
- **ast:** `Postprocess`
- **ast:** [`CompileContext`] remove `preprocess`
- **compile:** [`CompileContext`] remove `preprocess`
- **ast:** `FragmentChild`, `FragmentChildMap`
- api improvements
- project rename

### :package: Build

- [[`d2bee66`](https://github.com/flex-development/mark/commit/d2bee6655bb0bb857edc55c05a069f0f40633333)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.3 to 0.18.4 ([#9](https://github.com/flex-development/mark/issues/9))
- [[`167cbf0`](https://github.com/flex-development/mark/commit/167cbf0848880a7ad491f52fd406158a4057cd49)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.4 to 0.18.5 ([#21](https://github.com/flex-development/mark/issues/21))
- [[`da640b1`](https://github.com/flex-development/mark/commit/da640b190542ddb69e68541b2ce282a8aaf65107)] **deps-dev:** Bump @commitlint/cli from 21.2.0 to 21.2.1 in the commitlint group ([#19](https://github.com/flex-development/mark/issues/19))
- [[`963dbe8`](https://github.com/flex-development/mark/commit/963dbe8898d32373688a797555915e9b0cf51da5)] **deps-dev:** Bump @commitlint/cli from 21.2.1 to 21.2.2 in the commitlint group ([#51](https://github.com/flex-development/mark/issues/51))
- [[`acf8ef8`](https://github.com/flex-development/mark/commit/acf8ef8083dfd617fc70ed268afa6028107b26c8)] **deps-dev:** Bump @commitlint/cli from 21.2.3 to 21.2.4 in the commitlint group ([#134](https://github.com/flex-development/mark/issues/134))
- [[`76ac12a`](https://github.com/flex-development/mark/commit/76ac12a86afb589ff5715563630bd8b7a19350e1)] **deps-dev:** Bump cspell from 10.0.1 to 10.1.0 ([#58](https://github.com/flex-development/mark/issues/58))
- [[`b0ace84`](https://github.com/flex-development/mark/commit/b0ace8421d8b83e21d8907001e1965da6f6343c2)] **deps-dev:** Bump cspell from 10.1.0 to 10.1.1 ([#60](https://github.com/flex-development/mark/issues/60))
- [[`50c796e`](https://github.com/flex-development/mark/commit/50c796e5be426f6d3bbe0fdda5253f36cb0fcfd6)] **deps-dev:** Bump cspell from 10.1.1 to 10.2.0 ([#68](https://github.com/flex-development/mark/issues/68))
- [[`e22f12c`](https://github.com/flex-development/mark/commit/e22f12cae308029a768eb0743e0c0c86913c488e)] **deps-dev:** Bump cspell from 10.2.0 to 10.3.0 ([#78](https://github.com/flex-development/mark/issues/78))
- [[`2b7cd39`](https://github.com/flex-development/mark/commit/2b7cd393f103e294619fcc58521f119832eed36b)] **deps-dev:** Bump cspell from 10.3.0 to 10.3.1 ([#82](https://github.com/flex-development/mark/issues/82))
- [[`b753b19`](https://github.com/flex-development/mark/commit/b753b191115c4150fe29e6ac2e70109059b1c8e9)] **deps-dev:** Bump cspell from 10.3.1 to 10.3.2 ([#84](https://github.com/flex-development/mark/issues/84))
- [[`79e4777`](https://github.com/flex-development/mark/commit/79e4777957ececd5dd72841f4ceaf84349470082)] **deps-dev:** Bump cspell from 10.3.2 to 10.3.3 ([#85](https://github.com/flex-development/mark/issues/85))
- [[`35561a6`](https://github.com/flex-development/mark/commit/35561a6fc2c2f96e9fdf11c699d88752a6697158)] **deps-dev:** Bump cspell from 10.3.4 to 10.3.5 ([#92](https://github.com/flex-development/mark/issues/92))
- [[`6b8fe10`](https://github.com/flex-development/mark/commit/6b8fe10674c47423031bbd022207689a64d16767)] **deps-dev:** Bump cspell from 10.3.5 to 10.3.6 ([#97](https://github.com/flex-development/mark/issues/97))
- [[`a2321ca`](https://github.com/flex-development/mark/commit/a2321ca2426fb6ba1e3cbcefa72060e4db996c10)] **deps-dev:** Bump cspell from 10.3.6 to 10.4.0 ([#131](https://github.com/flex-development/mark/issues/131))
- [[`262f7d2`](https://github.com/flex-development/mark/commit/262f7d27fcfe3fd2fd12dbb9f268d00669dcad7f)] **deps-dev:** Bump dprint from 0.54.0 to 0.55.1 ([#13](https://github.com/flex-development/mark/issues/13))
- [[`1fac5e0`](https://github.com/flex-development/mark/commit/1fac5e0b64578917f5565d64d0209bdfd3cf6a9a)] **deps-dev:** Bump dprint from 0.55.1 to 0.55.2 ([#24](https://github.com/flex-development/mark/issues/24))
- [[`a018831`](https://github.com/flex-development/mark/commit/a01883182303de896a7dcc8ed558592bd2e76fe9)] **deps-dev:** Bump dprint from 0.55.2 to 0.56.1 ([#57](https://github.com/flex-development/mark/issues/57))
- [[`fb4b83c`](https://github.com/flex-development/mark/commit/fb4b83cf08bb204bf51f5bc75fb562de31af1ada)] **deps-dev:** Bump dprint from 0.56.1 to 0.57.0 ([#67](https://github.com/flex-development/mark/issues/67))
- [[`0021b2d`](https://github.com/flex-development/mark/commit/0021b2de2d21cf508b6fe550e565ed5e081a3926)] **deps-dev:** Bump dprint from 0.57.0 to 0.57.4 ([#72](https://github.com/flex-development/mark/issues/72))
- [[`9ba7844`](https://github.com/flex-development/mark/commit/9ba7844f65f016dd00538c9b908f25d0900354b3)] **deps-dev:** bump dprint from 0.57.4 to 0.60.1
- [[`0e2a6a0`](https://github.com/flex-development/mark/commit/0e2a6a03824d0bbe2cd43b8646a3a9b75e92e492)] **deps-dev:** Bump dprint from 0.63.0 to 0.64.0 ([#136](https://github.com/flex-development/mark/issues/136))
- [[`d914916`](https://github.com/flex-development/mark/commit/d914916a134a2be853e86eba0cd3a1c7bc8eaa97)] **deps-dev:** Bump dprint from 0.64.0 to 0.64.3 ([#141](https://github.com/flex-development/mark/issues/141))
- [[`9b49f38`](https://github.com/flex-development/mark/commit/9b49f38cfd9f768fc2dd543d32d14f206b6212c0)] **deps-dev:** Bump happy-dom from 20.10.3 to 20.10.4 ([#3](https://github.com/flex-development/mark/issues/3))
- [[`0e56748`](https://github.com/flex-development/mark/commit/0e56748acbf965e2e7f50d99727e3948187d4809)] **deps-dev:** Bump happy-dom from 20.10.4 to 20.10.5 ([#4](https://github.com/flex-development/mark/issues/4))
- [[`a55595f`](https://github.com/flex-development/mark/commit/a55595fa14b4eadc643ce808f72963b77a11a518)] **deps-dev:** Bump happy-dom from 20.10.5 to 20.10.6 ([#5](https://github.com/flex-development/mark/issues/5))
- [[`267419a`](https://github.com/flex-development/mark/commit/267419a4347be8d814680a0a0c9cedd9f2b1b806)] **deps-dev:** Bump happy-dom from 20.10.6 to 20.11.0 ([#27](https://github.com/flex-development/mark/issues/27))
- [[`ff7f5e4`](https://github.com/flex-development/mark/commit/ff7f5e4f2a66d0301992849f0af166f21c258bc2)] **deps-dev:** Bump happy-dom from 20.11.0 to 20.11.1 ([#32](https://github.com/flex-development/mark/issues/32))
- [[`2d33204`](https://github.com/flex-development/mark/commit/2d33204bd1f6a4d3936ec64ab1a9a2d24ccce0f0)] **deps-dev:** Bump happy-dom from 20.11.1 to 20.11.2 ([#48](https://github.com/flex-development/mark/issues/48))
- [[`6e69da2`](https://github.com/flex-development/mark/commit/6e69da272364b51279ce022d6ac49926fd1ca9b7)] **deps-dev:** Bump happy-dom from 20.11.12 to 20.11.15 ([#63](https://github.com/flex-development/mark/issues/63))
- [[`efb5535`](https://github.com/flex-development/mark/commit/efb5535fa90983383b2c7c0917e4b411d828ca26)] **deps-dev:** Bump happy-dom from 20.11.15 to 20.12.0 ([#64](https://github.com/flex-development/mark/issues/64))
- [[`265b129`](https://github.com/flex-development/mark/commit/265b129be492b3a473e927ff206387724ebda773)] **deps-dev:** Bump happy-dom from 20.11.2 to 20.11.6 ([#55](https://github.com/flex-development/mark/issues/55))
- [[`2770b5b`](https://github.com/flex-development/mark/commit/2770b5bc0a5e15104b1bf43b33ead1fa4a64d728)] **deps-dev:** Bump happy-dom from 20.11.6 to 20.11.12 ([#62](https://github.com/flex-development/mark/issues/62))
- [[`989d6ca`](https://github.com/flex-development/mark/commit/989d6ca4d6593845219e87dacb4800f6ead82ce9)] **deps-dev:** Bump happy-dom from 20.12.0 to 20.14.0 ([#71](https://github.com/flex-development/mark/issues/71))
- [[`ddc4790`](https://github.com/flex-development/mark/commit/ddc4790758143214dcd36d2fbabdecfcc6d41ea9)] **deps-dev:** Bump happy-dom from 20.14.0 to 20.14.3 ([#79](https://github.com/flex-development/mark/issues/79))
- [[`926de30`](https://github.com/flex-development/mark/commit/926de3022dcbf00a2c120703fe984c6ef5def04d)] **deps-dev:** Bump happy-dom from 20.14.3 to 20.14.5 ([#81](https://github.com/flex-development/mark/issues/81))
- [[`d3076ed`](https://github.com/flex-development/mark/commit/d3076edbabe99fd697f6c489881ee6b116c93f15)] **deps-dev:** Bump happy-dom from 21.0.1 to 21.0.3 ([#129](https://github.com/flex-development/mark/issues/129))
- [[`af7bf29`](https://github.com/flex-development/mark/commit/af7bf2990c03dc6e4af4b0b5fb84bfd6cbbbbb6c)] **deps-dev:** Bump happy-dom from 21.0.3 to 21.0.4 ([#140](https://github.com/flex-development/mark/issues/140))
- [[`913f102`](https://github.com/flex-development/mark/commit/913f102f94f8ac97c9c9da412196af9736f9de5b)] **deps-dev:** Bump rollup from 4.62.0 to 4.62.2 ([#7](https://github.com/flex-development/mark/issues/7))
- [[`18a1180`](https://github.com/flex-development/mark/commit/18a11803caeb5fcb3a5ca87cc39fd0932b19f7c0)] **deps-dev:** Bump rollup from 4.62.2 to 4.62.3 ([#35](https://github.com/flex-development/mark/issues/35))
- [[`39627da`](https://github.com/flex-development/mark/commit/39627dad79c6cd1c282070f3999e900351776d5a)] **deps-dev:** Bump rollup from 4.62.4 to 4.62.5 in the rollup group ([#53](https://github.com/flex-development/mark/issues/53))
- [[`ac288e7`](https://github.com/flex-development/mark/commit/ac288e7b420c7cad0ddc5cb1477c42b3b63e84b2)] **deps-dev:** Bump rollup from 4.62.5 to 4.63.1 in the rollup group across 1 directory ([#61](https://github.com/flex-development/mark/issues/61))
- [[`69d0e13`](https://github.com/flex-development/mark/commit/69d0e13661b4fc13f230d0853ca9ffd248f4e9e0)] **deps-dev:** Bump rollup from 4.63.1 to 4.63.2 in the rollup group across 1 directory ([#80](https://github.com/flex-development/mark/issues/80))
- [[`c3f7faf`](https://github.com/flex-development/mark/commit/c3f7fafde59b68c74198c5998b7ad3439a262fa9)] **deps-dev:** Bump rollup from 4.63.2 to 4.63.3 in the rollup group ([#83](https://github.com/flex-development/mark/issues/83))
- [[`7a0d354`](https://github.com/flex-development/mark/commit/7a0d354a3b061f73ffa48c35de3d1b888e195a9d)] **deps-dev:** Bump rollup from 4.63.3 to 4.63.4 in the rollup group ([#86](https://github.com/flex-development/mark/issues/86))
- [[`ac8645e`](https://github.com/flex-development/mark/commit/ac8645ee1d264a7c26b231f621fe5f14aa88d537)] **deps-dev:** Bump rollup from 4.63.5 to 4.63.6 in the rollup group ([#94](https://github.com/flex-development/mark/issues/94))
- [[`f86dfb5`](https://github.com/flex-development/mark/commit/f86dfb58c8b3558c2bac4a575a193d604dfcb71a)] **deps-dev:** Bump rollup from 4.63.6 to 4.64.0 in the rollup group ([#99](https://github.com/flex-development/mark/issues/99))
- [[`6955cbf`](https://github.com/flex-development/mark/commit/6955cbfa386c1fae6b5ec1a5dbe5f95569eb8306)] **deps-dev:** Bump rollup from 4.64.10 to 4.64.12 in the rollup group ([#137](https://github.com/flex-development/mark/issues/137))
- [[`8b9cc9b`](https://github.com/flex-development/mark/commit/8b9cc9bf075aa988039b377ff3f7d4512f0fe830)] **deps-dev:** Bump rollup from 4.64.12 to 4.65.0 in the rollup group ([#138](https://github.com/flex-development/mark/issues/138))
- [[`0cb5274`](https://github.com/flex-development/mark/commit/0cb52742c864fef31e94b15924ff07ddc62468f9)] **deps-dev:** Bump rollup from 4.64.6 to 4.64.7 in the rollup group across 1 directory ([#130](https://github.com/flex-development/mark/issues/130))
- [[`93c54e5`](https://github.com/flex-development/mark/commit/93c54e55c7762c1bd22e0f439e7d18ae7f107850)] **deps-dev:** Bump rollup from 4.64.7 to 4.64.9 in the rollup group ([#133](https://github.com/flex-development/mark/issues/133))
- [[`ecdf497`](https://github.com/flex-development/mark/commit/ecdf4977ea2a5e42281220c8c290d25904ecd005)] **deps-dev:** Bump rollup from 4.64.9 to 4.64.10 in the rollup group across 1 directory ([#135](https://github.com/flex-development/mark/issues/135))
- [[`86d75c0`](https://github.com/flex-development/mark/commit/86d75c003fb2248e1887168a6f2eb556d790cfa4)] **deps-dev:** bump rollup packages
- [[`e678f98`](https://github.com/flex-development/mark/commit/e678f989b546db91dcb65dac1a9e09d505c41581)] **deps-dev:** Bump sh-syntax from 0.5.8 to 0.6.0 ([#20](https://github.com/flex-development/mark/issues/20))
- [[`2a89e56`](https://github.com/flex-development/mark/commit/2a89e56abcf90af69f29b56b942c34ebd8dba459)] **deps-dev:** Bump the commitlint group across 1 directory with 2 updates ([#11](https://github.com/flex-development/mark/issues/11))
- [[`6c8cd51`](https://github.com/flex-development/mark/commit/6c8cd5179c73acb5fe15bd4f3d05c92caeab7e4b)] **deps-dev:** Bump the commitlint group with 2 updates ([#15](https://github.com/flex-development/mark/issues/15))
- [[`37aefb7`](https://github.com/flex-development/mark/commit/37aefb74bc8de2afc7c6496270977bc33d41c91e)] **deps-dev:** Bump the commitlint group with 2 updates ([#88](https://github.com/flex-development/mark/issues/88))
- [[`67c78e4`](https://github.com/flex-development/mark/commit/67c78e4f4b943e39c1358e052e432f86b1ff1503)] **deps-dev:** Bump the vitest group across 1 directory with 2 updates ([#128](https://github.com/flex-development/mark/issues/128))
- [[`b99986d`](https://github.com/flex-development/mark/commit/b99986dfe9044793cfe83a8dddecee831322d03f)] **deps-dev:** Bump the vitest group across 1 directory with 2 updates ([#95](https://github.com/flex-development/mark/issues/95))
- [[`24d9a62`](https://github.com/flex-development/mark/commit/24d9a6206aaded09a2c5043a2b905758d27946e3)] **deps-dev:** Bump the vitest group across 1 directory with 4 updates ([#54](https://github.com/flex-development/mark/issues/54))
- [[`4a30c4d`](https://github.com/flex-development/mark/commit/4a30c4d7c70a9646bb01e7b779751ac66b38b725)] **deps-dev:** Bump the vitest group with 3 updates ([#18](https://github.com/flex-development/mark/issues/18))
- [[`fec95a0`](https://github.com/flex-development/mark/commit/fec95a069d317d1ed98b2e3110d34c34cfb5d5f8)] **deps-dev:** Bump the vitest group with 3 updates ([#2](https://github.com/flex-development/mark/issues/2))
- [[`98ff26e`](https://github.com/flex-development/mark/commit/98ff26e618db2bb6e215911e9eadf89f15170ac4)] **deps-dev:** Bump vite from 8.3.1 to 8.3.2 ([#98](https://github.com/flex-development/mark/issues/98))
- [[`0d5d96b`](https://github.com/flex-development/mark/commit/0d5d96b6b9fe8e3e7818131c76aa42bd1d479a6f)] **deps-dev:** Bump vite from 8.3.2 to 8.3.3 ([#105](https://github.com/flex-development/mark/issues/105))
- [[`469db7a`](https://github.com/flex-development/mark/commit/469db7ab63e7b6d5176fb6d6b1e9ad4c0c686a99)] **deps-dev:** Bump vite from 8.3.4 to 8.3.5 ([#139](https://github.com/flex-development/mark/issues/139))
- [[`d805e04`](https://github.com/flex-development/mark/commit/d805e04444b2b8c4d97f001c7fc6afe075cb04d8)] **deps:** Bump brace-expansion from 1.1.15 to 1.1.16 ([#31](https://github.com/flex-development/mark/issues/31))
- [[`6b99b79`](https://github.com/flex-development/mark/commit/6b99b79240663341b07250ac4c9fa374f772eea0)] **deps:** Bump brace-expansion from 1.1.16 to 1.1.21 ([#93](https://github.com/flex-development/mark/issues/93))
- [[`9fd570e`](https://github.com/flex-development/mark/commit/9fd570eeb69bc683ede6cb4c18fc140faa1e9cc4)] **deps:** Bump browserslist from 4.28.2 to 4.28.8 ([#65](https://github.com/flex-development/mark/issues/65))
- [[`bade2c0`](https://github.com/flex-development/mark/commit/bade2c0ad9dfd612f3b9b916d0355fb5505f9a49)] **deps:** Bump fast-uri from 3.1.2 to 3.1.4 ([#33](https://github.com/flex-development/mark/issues/33))
- [[`690beb2`](https://github.com/flex-development/mark/commit/690beb24e9653a6625652f44fb6465f31f1d9f12)] **deps:** Bump fast-uri from 3.1.4 to 3.1.5 ([#42](https://github.com/flex-development/mark/issues/42))
- [[`477e410`](https://github.com/flex-development/mark/commit/477e410876796977b3fe86df465aea50eb275096)] **deps:** Bump fast-uri from 3.1.5 to 3.1.7 ([#66](https://github.com/flex-development/mark/issues/66))
- [[`00498ff`](https://github.com/flex-development/mark/commit/00498ff0d7aceb205480398590fe66a6379a02db)] **deps:** Bump fast-uri from 3.1.7 to 3.1.9 ([#142](https://github.com/flex-development/mark/issues/142))
- [[`97820f6`](https://github.com/flex-development/mark/commit/97820f6e9758f4255e8df344201b8594bb415789)] **deps:** Bump js-yaml from 4.2.0 to 4.3.0 ([#30](https://github.com/flex-development/mark/issues/30))
- [[`489bdb1`](https://github.com/flex-development/mark/commit/489bdb10cb776369f8e581111054d451bd10cb6c)] **deps:** Bump js-yaml from 4.3.0 to 4.3.1 ([#45](https://github.com/flex-development/mark/issues/45))
- [[`2639671`](https://github.com/flex-development/mark/commit/26396718f074d0749a766bf2416a8acc3f848244)] **deps:** Bump js-yaml from 4.3.1 to 4.3.2 ([#74](https://github.com/flex-development/mark/issues/74))
- [[`5f30009`](https://github.com/flex-development/mark/commit/5f3000901b01b064f63187fc947bcf34498576cb)] **deps:** Bump postcss from 8.5.15 to 8.5.23 ([#36](https://github.com/flex-development/mark/issues/36))
- [[`65dbb78`](https://github.com/flex-development/mark/commit/65dbb78b364ff9a8dd038736d8e6b8459d2962be)] **deps:** Bump smol-toml from 1.8.0 to 1.9.0 ([#102](https://github.com/flex-development/mark/issues/102))
- [[`59da49b`](https://github.com/flex-development/mark/commit/59da49b395d5b4988842b93021470dcc28411e5f)] **deps:** Bump source-map-js from 1.2.1 to 1.2.2 ([#103](https://github.com/flex-development/mark/issues/103))
- [[`6a2e201`](https://github.com/flex-development/mark/commit/6a2e20138b8856f40bb30ff6eb684edc86e28a04)] **deps:** Bump tar from 7.5.16 to 7.5.20 ([#29](https://github.com/flex-development/mark/issues/29))
- [[`110fc0f`](https://github.com/flex-development/mark/commit/110fc0fcc2ac0671677167ee6215e983ae66155b)] **deps:** Bump tar from 7.5.20 to 7.5.22 ([#37](https://github.com/flex-development/mark/issues/37))
- [[`8521800`](https://github.com/flex-development/mark/commit/8521800904cdbcc8631c86b4caa7c9d8a3b84df7)] **deps:** Bump undici from 6.26.0 to 6.27.0 ([#8](https://github.com/flex-development/mark/issues/8))
- [[`4aff6c9`](https://github.com/flex-development/mark/commit/4aff6c92dd54135a9f97f0954479c9929390ba65)] **deps:** Bump undici from 6.27.0 to 6.28.0 ([#41](https://github.com/flex-development/mark/issues/41))
- [[`31957d2`](https://github.com/flex-development/mark/commit/31957d29982ece9a51dc455a4545a18aec4d4ca5)] **deps:** Bump undici from 6.28.0 to 6.29.0 ([#91](https://github.com/flex-development/mark/issues/91))
- [[`c77154c`](https://github.com/flex-development/mark/commit/c77154c08c2c52937971bdcaba13d4ab551eb565)] **deps:** Bump undici from 6.29.0 to 6.29.1 ([#143](https://github.com/flex-development/mark/issues/143))
- [[`a63a5f1`](https://github.com/flex-development/mark/commit/a63a5f141eab963ad04acc45a6e883ae510448b7)] **yarn:** bump yarn from 4.16.0 to 4.17.0
- [[`109aa1c`](https://github.com/flex-development/mark/commit/109aa1cb7b5bef467478bc765dfc01a10d0b8869)] **yarn:** bump yarn from 4.17.0 to 4.18.0

### :robot: Continuous Integration

- [[`8047fe4`](https://github.com/flex-development/mark/commit/8047fe47b0e51e533f5778bc16c491422df44b38)] **deps:** Bump actions/cache from 5.0.5 to 6.0.0 ([#10](https://github.com/flex-development/mark/issues/10))
- [[`f9e0a62`](https://github.com/flex-development/mark/commit/f9e0a62d175ce398c6b0f062db5d506510d0c9db)] **deps:** Bump actions/cache from 6.0.0 to 6.1.0 ([#12](https://github.com/flex-development/mark/issues/12))
- [[`3962375`](https://github.com/flex-development/mark/commit/396237589ce4fa4734557acae07159e9e651223b)] **deps:** Bump actions/checkout from 6.0.3 to 7.0.0 ([#6](https://github.com/flex-development/mark/issues/6))
- [[`0508ef4`](https://github.com/flex-development/mark/commit/0508ef447dbcf1dce95f7c7d7b4ef813868f4976)] **deps:** Bump actions/checkout from 7.0.0 to 7.0.1 ([#28](https://github.com/flex-development/mark/issues/28))
- [[`0000c9d`](https://github.com/flex-development/mark/commit/0000c9dfff38076f87f03c9213e29b777b7556b4)] **deps:** Bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([#126](https://github.com/flex-development/mark/issues/126))
- [[`68786f4`](https://github.com/flex-development/mark/commit/68786f457e0fcece85c4b20d5d4815e18c0ad41c)] **deps:** Bump actions/setup-node from 6.4.0 to 7.0.0 ([#23](https://github.com/flex-development/mark/issues/23))
- [[`67bd900`](https://github.com/flex-development/mark/commit/67bd90025bc74f9b8b9e9ac9ca9ef93f55383469)] **deps:** Bump actions/setup-node from 7.0.0 to 7.1.0 ([#114](https://github.com/flex-development/mark/issues/114))
- [[`9e53869`](https://github.com/flex-development/mark/commit/9e53869ba59f1d8c1a6396e58d32a223d8b85647)] **deps:** Bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#115](https://github.com/flex-development/mark/issues/115))
- [[`1877461`](https://github.com/flex-development/mark/commit/1877461ea0502b6b7fabf8e5936dd58fdb308326)] **deps:** Bump dprint/check from 2.3 to 2.4 ([#73](https://github.com/flex-development/mark/issues/73))
- [[`09010e8`](https://github.com/flex-development/mark/commit/09010e8f301b9a04100bd9f988606709f9674ff5)] **deps:** Bump dprint/check from 2.4 to 2.5 ([#75](https://github.com/flex-development/mark/issues/75))
- [[`7abf540`](https://github.com/flex-development/mark/commit/7abf5401d762d55ece8f7918e2366df9294c09f7)] **deps:** Bump streetsidesoftware/cspell-action from 8.4.0 to 9.0.1 ([#52](https://github.com/flex-development/mark/issues/52))
- [[`609c70d`](https://github.com/flex-development/mark/commit/609c70d7aae97306772e654d31a55d24459d6007)] **deps:** Bump streetsidesoftware/cspell-action from 9.0.1 to 9.1.0 ([#69](https://github.com/flex-development/mark/issues/69))
- [[`1eb59a1`](https://github.com/flex-development/mark/commit/1eb59a114ec07add7124b8d9b68cb21be97a1365)] **deps:** Bump streetsidesoftware/cspell-action from 9.1.0 to 9.2.0 ([#127](https://github.com/flex-development/mark/issues/127))
- [[`83abe7e`](https://github.com/flex-development/mark/commit/83abe7e9640f8015448042e7d6d53efc9b44273a)] **workflows:** `dependabot-dedupe` -> `dependabot-packages`

### :pencil: Documentation

- [[`55a9173`](https://github.com/flex-development/mark/commit/55a9173c2e41e0fbef410cf5a75d0614553ecbbd)] fix link to q&a discussion category
- [[`e3e98a5`](https://github.com/flex-development/mark/commit/e3e98a5f26e055b111ea3b220ffee7af9ef7b835)] **parse:** [`Now`] update summary

### :sparkles: Features

- [[`4b87213`](https://github.com/flex-development/mark/commit/4b872133f61892bf1c09d8d1bf97b1b07977c46a)] **ast:** `Context`, `ContextMap`
- [[`cf4c939`](https://github.com/flex-development/mark/commit/cf4c939fb00d5f697e065b196f589d1194da5272)] **ast:** `Extensions`
- [[`2d89748`](https://github.com/flex-development/mark/commit/2d89748b4bd0121a7388e410afacca4d634ab23e)] **ast:** hooks
- [[`187cfd3`](https://github.com/flex-development/mark/commit/187cfd39a8f4df810daed62eacdc733f194494df)] **ast:** migrate ast types from `@flex-development/fsm-compiler`
- [[`83a492d`](https://github.com/flex-development/mark/commit/83a492ded5590a36e9ba73ea7b1a7b0e06f7bf43)] **ast:** `FragmentChild`, `FragmentChildMap`
- [[`711302f`](https://github.com/flex-development/mark/commit/711302f71ef32750734c9e6ed4414fd39366d5ca)] **ast:** `Postprocess`
- [[`65edb6e`](https://github.com/flex-development/mark/commit/65edb6e3db78c78dc2463dcaf54b8cf5abd79989)] **compile:** `Context`, `ContextMap`
- [[`4fa6770`](https://github.com/flex-development/mark/commit/4fa677092f2c365738378b9785ba9c51cccfd435)] **compile:** `Extensions`
- [[`3313364`](https://github.com/flex-development/mark/commit/3313364d2685d994adb0a0267c98ba324747fe94)] **compile:** `InitializeResult`
- [[`f9fad72`](https://github.com/flex-development/mark/commit/f9fad72f4f0f1fd7dbd9015eaea728765cdcb845)] **compile:** `Postprocess`
- [[`52887df`](https://github.com/flex-development/mark/commit/52887df673a1f31ce884790e4b62268e2d689497)] **compile:** hooks
- [[`47f18e3`](https://github.com/flex-development/mark/commit/47f18e32c8b63c98a9b4a1f75999f5a6fa05e474)] **compile:** migrate types from `@flex-development/fsm-compiler`
- [[`1a7969e`](https://github.com/flex-development/mark/commit/1a7969ee935d7186d410b5d9b0d3f17869b2f90d)] **core:** `IfNever`, `IsNever`
- [[`7e23bd5`](https://github.com/flex-development/mark/commit/7e23bd562e41e5406e6315f6f7e86fa4305a8a2c)] **parse:** [`Hooks`] `afterStore`, `beforeStore`
- [[`c06fdc8`](https://github.com/flex-development/mark/commit/c06fdc8e032bf148342bf33a4bd3ed8a7997788f)] **parse:** [`TokenizeContext`] `check`, `parent`
- [[`6cf00d3`](https://github.com/flex-development/mark/commit/6cf00d3c75a2078516c2680a2e24c04420493a4a)] **parse:** [`TokenizeContext`] `contentType`
- [[`f78ccbe`](https://github.com/flex-development/mark/commit/f78ccbe1ff7ebeebec6607f39dcbbcd125b976ce)] **parse:** [`TokenizeContext`] `noEmptyTokens`, `noPrevious`
- [[`18ee9ce`](https://github.com/flex-development/mark/commit/18ee9cec05552697cafabfa1f9a9294dc36535f4)] **parse:** `CodeCheck`
- [[`4dcdb47`](https://github.com/flex-development/mark/commit/4dcdb4769ab042c76b0ad6daab623b86a7619c6b)] **parse:** `Construct#continuation`
- [[`00805d7`](https://github.com/flex-development/mark/commit/00805d7b4d81334448a2acf213c9105bbf4297c9)] **parse:** `Construct#exit`, `Exiter`
- [[`c584c3d`](https://github.com/flex-development/mark/commit/c584c3df25af0e60465738860635bc565a44c320)] **parse:** `ContainerState`, `TokenizeContext#containerState`
- [[`9a157db`](https://github.com/flex-development/mark/commit/9a157dbfc5822e3bd6c513e32855bceace566320)] **parse:** `Context`, `ContextMap`
- [[`39a8ff1`](https://github.com/flex-development/mark/commit/39a8ff1fff66a8d3df95f6f548951af0c8063376)] **parse:** `Extension#settings`
- [[`9e34521`](https://github.com/flex-development/mark/commit/9e3452117c3b772569489327bcf54d89ddfa4efa)] **parse:** `Extensions`, `ParseOptions`
- [[`8991acf`](https://github.com/flex-development/mark/commit/8991acfcebf1141cab27550777cfb7f846e3fe84)] **parse:** `Skip`
- [[`4a7e56e`](https://github.com/flex-development/mark/commit/4a7e56e925ca0cdccf91e160c8c5331d0e5fff5a)] **parse:** `TokenizeContext#moveOnBreak`
- [[`bc6d637`](https://github.com/flex-development/mark/commit/bc6d637c9a1b3f1cc0acb4573ff5027c681cbacd)] **parse:** lifecycle hooks
- [[`6ed1320`](https://github.com/flex-development/mark/commit/6ed132039a9739feb55d6e274bc48c2cd1300db6)] **parse:** migrate types from `@flex-development/fsm-tokenizer`
- [[`566fbcd`](https://github.com/flex-development/mark/commit/566fbcd8394301afc14115eee8377a560a6f1c84)] **parse:** re-export `Column`, `Line`, `Offset`

### :bug: Fixes

- [[`c3fc256`](https://github.com/flex-development/mark/commit/c3fc256412b45319108ebe8754543b8c1f3f1a47)] **ast:** [`Postprocess`] `Context` import
- [[`c24d82e`](https://github.com/flex-development/mark/commit/c24d82ecf9737459fa0ec335c6a17607b4268a80)] **ast:** export `Postprocess`
- [[`4f44837`](https://github.com/flex-development/mark/commit/4f448371fcc0ce0adba6e8ef45126a8eb56437ee)] **parse:** export `ParseOptions`

### :house_with_garden: Housekeeping

- [[`806260c`](https://github.com/flex-development/mark/commit/806260c470ed4bd642aec4ec314355ea2777a188)] fix release script
- [[`47237dd`](https://github.com/flex-development/mark/commit/47237ddab01ac33960488506655f354c0d67cbc3)] initial commit
- [[`d9c5f15`](https://github.com/flex-development/mark/commit/d9c5f1547889a94664ef544a5a5f725800d01ceb)] monorepo conversion
- [[`fcf6b4e`](https://github.com/flex-development/mark/commit/fcf6b4e16ca84d1065df1f3d87cb0f154afa3ce8)] update project architecture
- [[`f5d930d`](https://github.com/flex-development/mark/commit/f5d930da39ab3f851767a9c4c806df006fe85d18)] **github:** fix required status checks
- [[`0449cef`](https://github.com/flex-development/mark/commit/0449ceff03932d4275020718577effbb705f3471)] **github:** update repo topics
- [[`45ec5c6`](https://github.com/flex-development/mark/commit/45ec5c6cbb12d18abe0b1327a2d81b26d8bbb5b8)] **pkg:** `funding`

### :mechanical_arm: Refactors

- [[`c810342`](https://github.com/flex-development/mark/commit/c810342ac2debd92fec7b7ecc085b9efedcd3b76)] api improvements
- [[`6e9b4cc`](https://github.com/flex-development/mark/commit/6e9b4cc739a3e9ccef71165874a4d2f80bb6bf93)] project rename
- [[`920c7b5`](https://github.com/flex-development/mark/commit/920c7b585b06cb7910827e79dbb92f740276eb3f)] **ast:** [`Handles`] convert to mapped type
- [[`07ea6d4`](https://github.com/flex-development/mark/commit/07ea6d40eddd805681bf8c2089a4ccd42c2995c9)] **ast:** [`CompileContext`] remove `preprocess`
- [[`c314e54`](https://github.com/flex-development/mark/commit/c314e540194cc9046d81ff392c95000a9b1cc4d5)] **compile:** [`CompileValue`] exclude `undefined`
- [[`0540c6e`](https://github.com/flex-development/mark/commit/0540c6e6b722d70548a98a7ae56bd4987808d8c8)] **compile:** [`Handles`] convert to mapped type
- [[`4bb7cd3`](https://github.com/flex-development/mark/commit/4bb7cd34efd48e7d0e08edb7416c5d04bc305334)] **compile:** [`CompileContext`] remove `preprocess`
- [[`8367acc`](https://github.com/flex-development/mark/commit/8367acc2c962a576768d9202343ce8cac7259b6d)] **compile:** [`Preprocess`] allow `void` return
- [[`61654a2`](https://github.com/flex-development/mark/commit/61654a2a2fd37c17b493e7ef6f205bb094da8ffb)] **parse:** [`TokenFields`] remove default fields
- [[`aa50a55`](https://github.com/flex-development/mark/commit/aa50a55f501d92abd6ae3af770c6434594518080)] **parse:** `Skip` -> `ApplySkip`
- [[`4ae8fcc`](https://github.com/flex-development/mark/commit/4ae8fccc51152dbd6646fd9c271fab10ad6a059e)] **parse:** `TokenFactory` -> `CreateToken`
- [[`ffef271`](https://github.com/flex-development/mark/commit/ffef27128312c3d3885fb151d4a75942b539c7e3)] **parse:** api improvements
- [[`a0a5161`](https://github.com/flex-development/mark/commit/a0a5161ad240e24930c68a91b0e721c61d1f5f2a)] **parse:** forbid token type `null`
- [[`cde4845`](https://github.com/flex-development/mark/commit/cde4845c3550ee23279e61ff594962110c61713e)] **parse:** improvements
- [[`d742e57`](https://github.com/flex-development/mark/commit/d742e57367980a39ee3bb87583cb1f80b5eacf0f)] **parse:** move `Numeric` to `core`

## [1.0.0-alpha.20](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.19...1.0.0-alpha.20) (2026-09-26)

### :package: Build

- [[`e170e62`](https://github.com/flex-development/mark-parser/commit/e170e626291b7f12cffafca0b8b7050a516f33c2)] **deps-dev:** bump cspell from 10.0.1 to 10.1.0 ([#444](https://github.com/flex-development/mark-parser/issues/444))
- [[`6aa2116`](https://github.com/flex-development/mark-parser/commit/6aa2116ab897878228ee30ab69c99b88f4a55325)] **deps-dev:** bump cspell from 10.1.0 to 10.1.1 ([#445](https://github.com/flex-development/mark-parser/issues/445))
- [[`92ff421`](https://github.com/flex-development/mark-parser/commit/92ff4212b01e40e3405d4ab6536d1a562c456c16)] **deps-dev:** bump cspell from 10.1.1 to 10.2.0 ([#455](https://github.com/flex-development/mark-parser/issues/455))
- [[`df79501`](https://github.com/flex-development/mark-parser/commit/df795014bbdd8ba06d03267704922cc2880eec8f)] **deps-dev:** bump cspell from 10.2.0 to 10.2.2 ([#459](https://github.com/flex-development/mark-parser/issues/459))
- [[`1599994`](https://github.com/flex-development/mark-parser/commit/1599994ca98dabde9e683cad0a0b914544000832)] **deps-dev:** bump cspell from 10.2.2 to 10.3.0 ([#465](https://github.com/flex-development/mark-parser/issues/465))
- [[`7cfad7f`](https://github.com/flex-development/mark-parser/commit/7cfad7f0deb4392aa6fbdbba3de99b0b2a6791ec)] **deps-dev:** bump cspell from 10.3.0 to 10.3.2 ([#472](https://github.com/flex-development/mark-parser/issues/472))
- [[`8745c3f`](https://github.com/flex-development/mark-parser/commit/8745c3fcdfa3cf39a36b66854967f7c3c54eb358)] **deps-dev:** bump cspell from 10.3.2 to 10.3.3 ([#474](https://github.com/flex-development/mark-parser/issues/474))
- [[`fe95e7c`](https://github.com/flex-development/mark-parser/commit/fe95e7cca4b0894be6233e87bc4a1be8bb14fde3)] **deps-dev:** bump dprint from 0.55.2 to 0.56.0 ([#441](https://github.com/flex-development/mark-parser/issues/441))
- [[`cefa7fe`](https://github.com/flex-development/mark-parser/commit/cefa7fe0769a9454ffc52e0ec9a0eddc226682ed)] **deps-dev:** bump dprint from 0.56.0 to 0.56.1 ([#443](https://github.com/flex-development/mark-parser/issues/443))
- [[`8f1f9a8`](https://github.com/flex-development/mark-parser/commit/8f1f9a8e7ed0ff3c164096b49089624a3081c4c7)] **deps-dev:** bump dprint from 0.56.1 to 0.57.0 ([#454](https://github.com/flex-development/mark-parser/issues/454))
- [[`403182c`](https://github.com/flex-development/mark-parser/commit/403182c53667bbc3d792b7676a9df965665868b3)] **deps-dev:** bump dprint from 0.57.0 to 0.57.4 ([#458](https://github.com/flex-development/mark-parser/issues/458))
- [[`5b3c5c4`](https://github.com/flex-development/mark-parser/commit/5b3c5c43084b48a1c4428382a5f34fd9d3df27ce)] **deps-dev:** bump happy-dom from 20.11.12 to 20.11.15 ([#449](https://github.com/flex-development/mark-parser/issues/449))
- [[`6fcf7cf`](https://github.com/flex-development/mark-parser/commit/6fcf7cf56bf5c029c98aa55263fd74cdc84f59ca)] **deps-dev:** bump happy-dom from 20.11.15 to 20.12.0 ([#450](https://github.com/flex-development/mark-parser/issues/450))
- [[`790a7cc`](https://github.com/flex-development/mark-parser/commit/790a7cceec72f8e79c1549520fa1c1002a6f8cc0)] **deps-dev:** bump happy-dom from 20.11.2 to 20.11.6 ([#440](https://github.com/flex-development/mark-parser/issues/440))
- [[`3ad966c`](https://github.com/flex-development/mark-parser/commit/3ad966cbdcb6ac4e2708a038b93db500d7aab5d6)] **deps-dev:** bump happy-dom from 20.11.6 to 20.11.12 ([#448](https://github.com/flex-development/mark-parser/issues/448))
- [[`17c4a07`](https://github.com/flex-development/mark-parser/commit/17c4a072228913117a25fa3edeab5b70744cf9e1)] **deps-dev:** bump happy-dom from 20.12.0 to 20.14.0 ([#460](https://github.com/flex-development/mark-parser/issues/460))
- [[`01faa9c`](https://github.com/flex-development/mark-parser/commit/01faa9c47aefd836f725d9f3e48572da89ecfd1c)] **deps-dev:** bump happy-dom from 20.14.0 to 20.14.3 ([#466](https://github.com/flex-development/mark-parser/issues/466))
- [[`ed193f8`](https://github.com/flex-development/mark-parser/commit/ed193f8b9a3f4e545ecf486f543020fa246c21fb)] **deps-dev:** bump happy-dom from 20.14.3 to 20.14.5 ([#468](https://github.com/flex-development/mark-parser/issues/468))
- [[`7ce69a1`](https://github.com/flex-development/mark-parser/commit/7ce69a132c66c58f7cc5ca4a3985c912c9e260af)] **deps-dev:** bump rollup from 4.62.4 to 4.62.5 in the rollup group ([#438](https://github.com/flex-development/mark-parser/issues/438))
- [[`5d471d0`](https://github.com/flex-development/mark-parser/commit/5d471d0f0e36b0ec30d2fb1ef843f6a8be83aee1)] **deps-dev:** bump rollup from 4.62.5 to 4.63.1 in the rollup group ([#447](https://github.com/flex-development/mark-parser/issues/447))
- [[`c932915`](https://github.com/flex-development/mark-parser/commit/c932915e0f2ebca1a8f4a11bfb84ca25610d6177)] **deps-dev:** bump rollup from 4.63.1 to 4.63.2 in the rollup group across 1 directory ([#467](https://github.com/flex-development/mark-parser/issues/467))
- [[`9c72926`](https://github.com/flex-development/mark-parser/commit/9c729263ca570494898255e497cdcb085a36ff29)] **deps-dev:** bump rollup from 4.63.2 to 4.63.3 in the rollup group across 1 directory ([#471](https://github.com/flex-development/mark-parser/issues/471))
- [[`e3a701e`](https://github.com/flex-development/mark-parser/commit/e3a701ef9fab8aefd661ce59a12b07b90db3bb0c)] **deps-dev:** bump rollup from 4.63.3 to 4.63.4 in the rollup group ([#475](https://github.com/flex-development/mark-parser/issues/475))
- [[`09401c4`](https://github.com/flex-development/mark-parser/commit/09401c498b3300ad32caea6e6b39a604a1e881b6)] **deps-dev:** bump the commitlint group with 2 updates ([#477](https://github.com/flex-development/mark-parser/issues/477))
- [[`407ab19`](https://github.com/flex-development/mark-parser/commit/407ab19de884ae679fc1c26b94eaf2e3d6a36693)] **deps-dev:** bump the vitest group across 1 directory with 4 updates ([#439](https://github.com/flex-development/mark-parser/issues/439))
- [[`04e5291`](https://github.com/flex-development/mark-parser/commit/04e5291ab569816ef27b4562a889f4a04b24c5ad)] **deps-dev:** bump tsx from 4.23.12 to 4.23.13 ([#451](https://github.com/flex-development/mark-parser/issues/451))
- [[`cb949fc`](https://github.com/flex-development/mark-parser/commit/cb949fc1d2583905183c3d1afed9d5f315050a61)] **deps-dev:** bump tsx from 4.23.13 to 4.23.15 ([#478](https://github.com/flex-development/mark-parser/issues/478))
- [[`e1e2838`](https://github.com/flex-development/mark-parser/commit/e1e2838c4f7f2f3c1796129fa879001d264ade82)] **deps:** bump browserslist from 4.28.2 to 4.28.8 ([#452](https://github.com/flex-development/mark-parser/issues/452))
- [[`fb7117b`](https://github.com/flex-development/mark-parser/commit/fb7117ba460a53b8c5c97c49b968f5a115262f7e)] **deps:** bump fast-uri from 3.1.5 to 3.1.7 ([#453](https://github.com/flex-development/mark-parser/issues/453))
- [[`5c29b03`](https://github.com/flex-development/mark-parser/commit/5c29b03d8ca1bf8edc0cb17250a60b8d6894b5bb)] **deps:** bump js-yaml from 4.3.1 to 4.3.2 ([#462](https://github.com/flex-development/mark-parser/issues/462))

### :robot: Continuous Integration

- [[`ed8b916`](https://github.com/flex-development/mark-parser/commit/ed8b916c5a369672d9eeef25ea814da9a3d9c28f)] **deps:** bump codecov/codecov-action from 7.0.0 to 7.1.0 ([#469](https://github.com/flex-development/mark-parser/issues/469))
- [[`2681499`](https://github.com/flex-development/mark-parser/commit/268149956e5df2185e989cc1df5f8c208ab077a3)] **deps:** bump codecov/codecov-action from 7.1.0 to 7.1.1 ([#473](https://github.com/flex-development/mark-parser/issues/473))
- [[`74b1f55`](https://github.com/flex-development/mark-parser/commit/74b1f559d285d20fe0e7ae5bd88c7deed23aed5a)] **deps:** bump dprint/check from 2.3 to 2.4 ([#461](https://github.com/flex-development/mark-parser/issues/461))
- [[`a0e7491`](https://github.com/flex-development/mark-parser/commit/a0e749168b76e164a013259c7b5ee599360c35cd)] **deps:** bump dprint/check from 2.4 to 2.5 ([#463](https://github.com/flex-development/mark-parser/issues/463))
- [[`d0d1012`](https://github.com/flex-development/mark-parser/commit/d0d10128419eac6c0647769db862e4569750491d)] **deps:** bump streetsidesoftware/cspell-action from 9.0.1 to 9.1.0 ([#456](https://github.com/flex-development/mark-parser/issues/456))

### :sparkles: Features

- [[`040c0b8`](https://github.com/flex-development/mark-parser/commit/040c0b81d6e4d17fc0ef7bfedd70e61a1f65f8c2)] **utils:** `Extension#settings` support

### :house_with_garden: Housekeeping

- [[`ef585e6`](https://github.com/flex-development/mark-parser/commit/ef585e632c0199e430258838665c3f758cfb7920)] update project architecture

## [1.0.0-alpha.19](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.18...1.0.0-alpha.19) (2026-08-24)

### :bug: Fixes

- [[`ff2dbe5`](https://github.com/flex-development/mark-parser/commit/ff2dbe5e49c1673b2d17fe0a82c62bb8336d38ae)] code point offsets

## [1.0.0-alpha.18](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.17...1.0.0-alpha.18) (2026-08-23)

### :package: Build

- [[`206bbf9`](https://github.com/flex-development/mark-parser/commit/206bbf9a920b81dff02106a6e4a1ef5528cbf958)] **deps-dev:** bump @commitlint/cli from 21.2.1 to 21.2.2 in the commitlint group ([#432](https://github.com/flex-development/mark-parser/issues/432))
- [[`92f15ca`](https://github.com/flex-development/mark-parser/commit/92f15ca0fd028e9118d17e66ee8e111e20dff7b2)] **deps-dev:** bump tsx from 4.23.11 to 4.23.12 ([#431](https://github.com/flex-development/mark-parser/issues/431))

### :robot: Continuous Integration

- [[`f71f44a`](https://github.com/flex-development/mark-parser/commit/f71f44ae806842bb7ad81838967005b75bfffb36)] **deps:** bump streetsidesoftware/cspell-action from 8.4.0 to 9.0.1 ([#433](https://github.com/flex-development/mark-parser/issues/433))

### :bug: Fixes

- [[`b85cc29`](https://github.com/flex-development/mark-parser/commit/b85cc29473537184a168ca1b19965e929c36eef7)] respect code point width

## [1.0.0-alpha.17](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.16...1.0.0-alpha.17) (2026-08-10)

### :sparkles: Features

- [[`db2ae8c`](https://github.com/flex-development/mark-parser/commit/db2ae8c61ac4a757876ab2db23a520e149c40323)] `effects.check` live binding
- [[`ab15303`](https://github.com/flex-development/mark-parser/commit/ab1530393df689f84dc35586bb34284cbfebc1c0)] support `TokenizeContext#copyContainerState`

## [1.0.0-alpha.16](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.15...1.0.0-alpha.16) (2026-08-10)

### :package: Build

- [[`6938a64`](https://github.com/flex-development/mark-parser/commit/6938a64b9fc654257313f6ce5c5a1e475baf8376)] **deps-dev:** bump happy-dom from 20.11.1 to 20.11.2
- [[`80b6f5c`](https://github.com/flex-development/mark-parser/commit/80b6f5c1329a1ee9bfe758ca0e4b22a2fe26ce6f)] **deps-dev:** bump rollup from 4.62.3 to 4.62.4 ([#414](https://github.com/flex-development/mark-parser/issues/414))
- [[`04c24f9`](https://github.com/flex-development/mark-parser/commit/04c24f970e937ce6b4f3076dd26253f50674132e)] **deps-dev:** bump rollup-plugin-dts from 6.4.1 to 6.5.1 ([#423](https://github.com/flex-development/mark-parser/issues/423))
- [[`418d45e`](https://github.com/flex-development/mark-parser/commit/418d45e440c846f88babe4520c1c34454a887d5e)] **deps-dev:** bump tsx from 4.23.10 to 4.23.11 ([#425](https://github.com/flex-development/mark-parser/issues/425))
- [[`2423df0`](https://github.com/flex-development/mark-parser/commit/2423df0bd123932f0fedcbe6bd4cb63632912869)] **deps-dev:** bump tsx from 4.23.5 to 4.23.10 ([#424](https://github.com/flex-development/mark-parser/issues/424))
- [[`3b7f34a`](https://github.com/flex-development/mark-parser/commit/3b7f34aeeddb7186d07b75c2274d45001a804d59)] **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([#417](https://github.com/flex-development/mark-parser/issues/417))
- [[`3c2d436`](https://github.com/flex-development/mark-parser/commit/3c2d4369e6c79aeba9283cbb6d9978f88a302775)] **deps:** bump js-yaml from 4.3.0 to 4.3.1 ([#420](https://github.com/flex-development/mark-parser/issues/420))
- [[`f2c5ca9`](https://github.com/flex-development/mark-parser/commit/f2c5ca9750d12c00cb00a07d1aceb8b6ef0aa9e4)] **deps:** bump undici from 6.27.0 to 6.28.0 ([#416](https://github.com/flex-development/mark-parser/issues/416))
- [[`e81c7c4`](https://github.com/flex-development/mark-parser/commit/e81c7c43624f1422f974e4d4b0bf99d2ca2c781d)] **yarn:** bump yarn from 4.17.1 to 4.18.0

### :robot: Continuous Integration

- [[`aea157e`](https://github.com/flex-development/mark-parser/commit/aea157ebfd00c69941c944ad66b2b3e922d08cbc)] **workflows:** `dependabot-dedupe` -> `dependabot-packages`

### :sparkles: Features

- [[`000bd49`](https://github.com/flex-development/mark-parser/commit/000bd4947fddcebe526e005043bd14ced3fe838a)] support `beforeStore` and `afterStore` hooks

### :house_with_garden: Housekeeping

- [[`bec2946`](https://github.com/flex-development/mark-parser/commit/bec29463a805774a8e2b801439e34f19aa6038fa)] **github:** [dependabot] add `rollup` group

## [1.0.0-alpha.15](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.14...1.0.0-alpha.15) (2026-08-06)

### :package: Build

- [[`860d442`](https://github.com/flex-development/mark-parser/commit/860d442ec0272139273be11a3f4e8d7c19d00b62)] **deps:** bump @flex-development/mark-util-character from 1.0.0 to 1.1.0

### :sparkles: Features

- [[`dc8c4d7`](https://github.com/flex-development/mark-parser/commit/dc8c4d7084fe2d30eaeefb4aea1c83a7bc013325)] [advanced] let users store internal state
- [[`73d2a7d`](https://github.com/flex-development/mark-parser/commit/73d2a7de49ca9a46722daa78adb1d60c5be5de69)] restore `containerState`

## [1.0.0-alpha.14](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.13...1.0.0-alpha.14) (2026-07-27)

### ⚠ BREAKING CHANGES

- lifecycle hooks

### :package: Build

- [[`224e8a1`](https://github.com/flex-development/mark-parser/commit/224e8a14870cb4263b2d6f5568217ca7ebafc605)] **deps-dev:** bump rollup from 4.62.2 to 4.62.3 ([#411](https://github.com/flex-development/mark-parser/issues/411))
- [[`7d49904`](https://github.com/flex-development/mark-parser/commit/7d4990411b3272541b9a95a1dfb0b39e74bde4a5)] **deps:** bump postcss from 8.5.15 to 8.5.23 ([#408](https://github.com/flex-development/mark-parser/issues/408))
- [[`1b90512`](https://github.com/flex-development/mark-parser/commit/1b90512d8342adcc291512140cec60d4e50a7ed7)] **deps:** bump tar from 7.5.20 to 7.5.22 ([#409](https://github.com/flex-development/mark-parser/issues/409))

### :sparkles: Features

- [[`ee3bd9b`](https://github.com/flex-development/mark-parser/commit/ee3bd9b181a938ed0f62ed4a2adb99d25fa7a6b7)] lifecycle hooks

## [1.0.0-alpha.13](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.12...1.0.0-alpha.13) (2026-07-25)

### :package: Build

- [[`61b1440`](https://github.com/flex-development/mark-parser/commit/61b1440fb64f640aaac871dfa21495a7a80b8b69)] **deps-dev:** bump happy-dom from 20.10.6 to 20.11.0 ([#399](https://github.com/flex-development/mark-parser/issues/399))
- [[`10a7acf`](https://github.com/flex-development/mark-parser/commit/10a7acf6f0ac3f2a4bb72dcfe3dbc1fe8073e15f)] **deps-dev:** bump happy-dom from 20.11.0 to 20.11.1 ([#404](https://github.com/flex-development/mark-parser/issues/404))
- [[`c27e484`](https://github.com/flex-development/mark-parser/commit/c27e484a1d8d0f306630495a146da83d23465971)] **deps:** bump brace-expansion from 1.1.15 to 1.1.16 ([#403](https://github.com/flex-development/mark-parser/issues/403))
- [[`900dcc0`](https://github.com/flex-development/mark-parser/commit/900dcc061fedb2ca99083870c17e18727acf5ea5)] **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([#405](https://github.com/flex-development/mark-parser/issues/405))
- [[`2c98a1f`](https://github.com/flex-development/mark-parser/commit/2c98a1f048322d013e9e333d977f392367df3ab4)] **deps:** bump js-yaml from 4.2.0 to 4.3.0 ([#401](https://github.com/flex-development/mark-parser/issues/401))
- [[`37a2f28`](https://github.com/flex-development/mark-parser/commit/37a2f28fbe68af85199e5188714a64a5026ee89b)] **deps:** bump tar from 7.5.16 to 7.5.20 ([#402](https://github.com/flex-development/mark-parser/issues/402))

### :robot: Continuous Integration

- [[`7eedd6a`](https://github.com/flex-development/mark-parser/commit/7eedd6a1cd94db820b1bf0104b27f273f96dcbe6)] **deps:** bump actions/checkout from 7.0.0 to 7.0.1 ([#400](https://github.com/flex-development/mark-parser/issues/400))

### :sparkles: Features

- [[`92529ac`](https://github.com/flex-development/mark-parser/commit/92529ac26c4c35ee3a3eb6ee43c02c107ba7a119)] [advanced] support custom `skip` method

## [1.0.0-alpha.12](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.11...1.0.0-alpha.12) (2026-07-19)

### ⚠ BREAKING CHANGES

- **deps:** bump @flex-development/mark from 1.0.0-alpha.1 to 1.0.0-alpha.2

### :package: Build

- [[`197f564`](https://github.com/flex-development/mark-parser/commit/197f5647d36f67a04a64b35ed2d32c26357ddbbf)] **deps-dev:** bump @arethetypeswrong/cli from 0.18.4 to 0.18.5 ([#391](https://github.com/flex-development/mark-parser/issues/391))
- [[`7d59525`](https://github.com/flex-development/mark-parser/commit/7d5952586dbedd287712b537517e46605670c29b)] **deps-dev:** bump @commitlint/cli from 21.2.0 to 21.2.1 in the commitlint group ([#389](https://github.com/flex-development/mark-parser/issues/389))
- [[`f0e00c8`](https://github.com/flex-development/mark-parser/commit/f0e00c8746d44b9a7b87a302a0c1e17019d1d00b)] **deps-dev:** bump dprint from 0.55.1 to 0.55.2 ([#395](https://github.com/flex-development/mark-parser/issues/395))
- [[`f000f49`](https://github.com/flex-development/mark-parser/commit/f000f490926d12c37863992afa8f7e93eff61715)] **deps-dev:** bump sh-syntax from 0.5.8 to 0.6.0 ([#390](https://github.com/flex-development/mark-parser/issues/390))
- [[`16a3cff`](https://github.com/flex-development/mark-parser/commit/16a3cff032406d6fc5bea05f599a4727ba19faf4)] **deps-dev:** bump the vitest group with 3 updates ([#387](https://github.com/flex-development/mark-parser/issues/387))
- [[`ce1f014`](https://github.com/flex-development/mark-parser/commit/ce1f0146766455b32c4b97d99fcb98993348aa78)] **deps-dev:** bump tsx from 4.22.5 to 4.23.0 ([#388](https://github.com/flex-development/mark-parser/issues/388))
- [[`f134e5a`](https://github.com/flex-development/mark-parser/commit/f134e5a2d74fce5d7267fc677589d746262e740d)] **deps-dev:** bump tsx from 4.23.0 to 4.23.1 ([#392](https://github.com/flex-development/mark-parser/issues/392))
- [[`5d9f65e`](https://github.com/flex-development/mark-parser/commit/5d9f65e94a1681817ad8b6105570e385120e5792)] **deps:** bump @flex-development/mark from 1.0.0-alpha.1 to 1.0.0-alpha.2
- [[`8d87bea`](https://github.com/flex-development/mark-parser/commit/8d87beac777211395737cd94317f59d6ae098c4d)] **yarn:** bump yarn from 4.17.0 to 4.17.1

### :robot: Continuous Integration

- [[`c16406b`](https://github.com/flex-development/mark-parser/commit/c16406b32e15c701529630f77b7dd3a39693d591)] **deps:** bump actions/setup-node from 6.4.0 to 7.0.0 ([#394](https://github.com/flex-development/mark-parser/issues/394))

## [1.0.0-alpha.11](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.10...1.0.0-alpha.11) (2026-07-05)

### :sparkles: Features

- [[`3c6ec99`](https://github.com/flex-development/mark-parser/commit/3c6ec99462a5c32834da3ef5ba67fed9d1c9c952)] configure calls to `Construct#previous`

## [1.0.0-alpha.10](https://github.com/flex-development/mark-parser/compare/1.0.0-alpha.9...1.0.0-alpha.10) (2026-07-04)

### ⚠ BREAKING CHANGES

- **deps:** bump @flex-development/mark-util-character to 1.0.0
- **deps:** add @flex-development/mark-util-character
- **deps:** add @flex-development/mark-util-chunked
- api improvements
- support `codes.bos`
- `ContextMap` support
- **deps:** `@flex-development/mark-util-symbol` integration
- project rename
- `@flex-development/fsm` integration

### :package: Build

- [[`ea332a8`](https://github.com/flex-development/mark-parser/commit/ea332a88aeb4b7839f355932af4fd703fc29d0f1)] codecov bundle analysis
- [[`7d966c7`](https://github.com/flex-development/mark-parser/commit/7d966c755920de3009c1583ceda624dd56ddfab3)] **deps-dev:** bump @arethetypeswrong/cli from 0.18.3 to 0.18.4 ([#375](https://github.com/flex-development/mark-parser/issues/375))
- [[`a4abde2`](https://github.com/flex-development/mark-parser/commit/a4abde2f947ddbda76aeb0f80a20a67be4f33c72)] **deps-dev:** bump dprint from 0.54.0 to 0.55.1
- [[`005531c`](https://github.com/flex-development/mark-parser/commit/005531c83452b90fcbdf0534c74c1b0173adeb2a)] **deps-dev:** bump happy-dom from 20.10.1 to 20.10.2 ([#364](https://github.com/flex-development/mark-parser/issues/364))
- [[`2cbde17`](https://github.com/flex-development/mark-parser/commit/2cbde17a4a3a6af0e367ff8b99fd44d2d0b0745e)] **deps-dev:** bump happy-dom from 20.10.2 to 20.10.3 ([#368](https://github.com/flex-development/mark-parser/issues/368))
- [[`b8cca05`](https://github.com/flex-development/mark-parser/commit/b8cca0528aef600283947915eae7518765e9296b)] **deps-dev:** bump happy-dom from 20.10.3 to 20.10.4 ([#370](https://github.com/flex-development/mark-parser/issues/370))
- [[`2dd802b`](https://github.com/flex-development/mark-parser/commit/2dd802bb97204583b002b75a420f858912e61966)] **deps-dev:** bump happy-dom from 20.10.4 to 20.10.5 ([#371](https://github.com/flex-development/mark-parser/issues/371))
- [[`8f5808e`](https://github.com/flex-development/mark-parser/commit/8f5808e0f360c83b840b926ae23fbc7345c41394)] **deps-dev:** bump happy-dom from 20.10.5 to 20.10.6 ([#372](https://github.com/flex-development/mark-parser/issues/372))
- [[`a090bea`](https://github.com/flex-development/mark-parser/commit/a090beae841bac0de9c436f7cd8e12b6ab1c7bc5)] **deps-dev:** bump rollup from 4.61.1 to 4.62.0 ([#367](https://github.com/flex-development/mark-parser/issues/367))
- [[`a8dbf5c`](https://github.com/flex-development/mark-parser/commit/a8dbf5c9e704f25463b09f957bd28a7e969653f4)] **deps-dev:** bump rollup from 4.62.0 to 4.62.2 ([#374](https://github.com/flex-development/mark-parser/issues/374))
- [[`abc40cd`](https://github.com/flex-development/mark-parser/commit/abc40cdfcbd6305f1a629305c255a3296a0cabdb)] **deps-dev:** bump the commitlint group across 1 directory with 2 updates ([#377](https://github.com/flex-development/mark-parser/issues/377))
- [[`50cafdf`](https://github.com/flex-development/mark-parser/commit/50cafdfbfac0bc9ffe4c589d47737399972e3314)] **deps-dev:** bump the commitlint group with 2 updates ([#381](https://github.com/flex-development/mark-parser/issues/381))
- [[`9b9d00b`](https://github.com/flex-development/mark-parser/commit/9b9d00b7cae76044398b388d6f842fb381ee91a1)] **deps-dev:** bump the vitest group with 3 updates ([#366](https://github.com/flex-development/mark-parser/issues/366))
- [[`a86e8f9`](https://github.com/flex-development/mark-parser/commit/a86e8f90832a3845a17d7074059f9d810cb5f090)] **deps-dev:** bump ts-dedent from 2.2.0 to 2.3.0 ([#365](https://github.com/flex-development/mark-parser/issues/365))
- [[`5a44495`](https://github.com/flex-development/mark-parser/commit/5a4449514fe144d3e08b3e6d7ee67c5822d7de03)] **deps-dev:** bump tsx from 4.22.4 to 4.22.5 ([#382](https://github.com/flex-development/mark-parser/issues/382))
- [[`52273e2`](https://github.com/flex-development/mark-parser/commit/52273e2abbbd2aac081c646ca18760676e95daa9)] **deps:** bump @flex-development/fsm from 566fbcd to 4f44837
- [[`33048e1`](https://github.com/flex-development/mark-parser/commit/33048e1199bb4125eee48d1a25c4aa7674b3f03f)] **deps:** bump @flex-development/mark to 1.0.0-alpha.1
- [[`82cbf71`](https://github.com/flex-development/mark-parser/commit/82cbf7148600dd743273a0088ecca083649e8e7a)] **deps:** bump @flex-development/mark-util-chunked to 1.0.0
- [[`343b28e`](https://github.com/flex-development/mark-parser/commit/343b28ea251569eb3cfa6b1f3e9d8899746d59ea)] **deps:** bump @flex-development/mark-util-symbol from 3.0.0 to 3.1.0
- [[`4361b3e`](https://github.com/flex-development/mark-parser/commit/4361b3eaabda1ca6e76095d19bca255900a9beb5)] **deps:** `@flex-development/mark-util-symbol` integration
- [[`59ddc91`](https://github.com/flex-development/mark-parser/commit/59ddc914bb76fb1fa63cd860d2526ce9783a70fe)] **deps:** add @flex-development/mark-util-character
- [[`98f00b1`](https://github.com/flex-development/mark-parser/commit/98f00b1a60ae5372f90999838664d18b36b37d09)] **deps:** add @flex-development/mark-util-chunked
- [[`9bf9ed4`](https://github.com/flex-development/mark-parser/commit/9bf9ed4cfcda7550b4333fb0dfde94416cca7a47)] **deps:** bump @flex-development/mark-util-character to 1.0.0
- [[`3cf47ad`](https://github.com/flex-development/mark-parser/commit/3cf47ad965f8d1e96e4cffa0cd1561d5977b0310)] **yarn:** bump yarn from 4.14.1 to 4.17.0

### :robot: Continuous Integration

- [[`0d11fbe`](https://github.com/flex-development/mark-parser/commit/0d11fbeea31b4a8779f48a54e8051e60841767a7)] **deps:** bump actions/cache from 5.0.5 to 6.0.0 ([#376](https://github.com/flex-development/mark-parser/issues/376))
- [[`0a8b651`](https://github.com/flex-development/mark-parser/commit/0a8b651fed2993a85e2e9a4ed5720bc9c404d1dc)] **deps:** bump actions/cache from 6.0.0 to 6.1.0 ([#378](https://github.com/flex-development/mark-parser/issues/378))
- [[`dad2184`](https://github.com/flex-development/mark-parser/commit/dad2184e189c30401b814a5a56d460429bfc7ac0)] **deps:** bump actions/checkout from 6.0.3 to 7.0.0 ([#373](https://github.com/flex-development/mark-parser/issues/373))
- [[`9d927ec`](https://github.com/flex-development/mark-parser/commit/9d927ecf0680e04c9b514a6d59751b4c50874407)] **deps:** bump codecov/codecov-action from 6.0.1 to 7.0.0 ([#363](https://github.com/flex-development/mark-parser/issues/363))

### :sparkles: Features

- [[`7d1ecf9`](https://github.com/flex-development/mark-parser/commit/7d1ecf9c5583b830e62d75fc463d9c8663e2061c)] `Options#noEmptyTokens`
- [[`8c66ac3`](https://github.com/flex-development/mark-parser/commit/8c66ac342e53f1b7a23308597be4a38bd23de4d4)] support `codes.bos`

### :house_with_garden: Housekeeping

- [[`4887710`](https://github.com/flex-development/mark-parser/commit/4887710471e74424727cb08be89ee385410771cc)] **pkg:** `funding`

### :mechanical_arm: Refactors

- [[`0d7f2cb`](https://github.com/flex-development/mark-parser/commit/0d7f2cb62fd2d9d770fca78ca6ed5d3a01684cb5)] `@flex-development/fsm` integration
- [[`605c3c5`](https://github.com/flex-development/mark-parser/commit/605c3c5965e826a2ded09557bbba0eaf0cf4775c)] `ContextMap` support
- [[`df8ceea`](https://github.com/flex-development/mark-parser/commit/df8ceeab7c8f5a65007332a2fe1dfe9e3eb5846c)] api improvements
- [[`e80a4bd`](https://github.com/flex-development/mark-parser/commit/e80a4bd3a5431b02b1f9ee3d75b16db3f5676ee8)] project rename

## [1.0.0-alpha.9](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.8...1.0.0-alpha.9) (2026-06-05)

### :sparkles: Features

- [[`29cabdc`](https://github.com/flex-development/mark-tokenizer/commit/29cabdc1f712d8b8d542e8a9f9fc49350d7a2324)] set debug namespace for content type tokenizer

## [1.0.0-alpha.8](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.7...1.0.0-alpha.8) (2026-06-04)

### :package: Build

- [[`32133e7`](https://github.com/flex-development/mark-tokenizer/commit/32133e7859ea4e7652fc6176d00ec0b8e2732403)] **deps-dev:** bump happy-dom from 20.9.0 to 20.10.1 ([#357](https://github.com/flex-development/mark-tokenizer/issues/357))
- [[`e6ef6ff`](https://github.com/flex-development/mark-tokenizer/commit/e6ef6ff2b55168f80178edc63d80fbe2e1fffbd2)] **deps-dev:** bump rollup from 4.61.0 to 4.61.1 ([#358](https://github.com/flex-development/mark-tokenizer/issues/358))
- [[`25d21f2`](https://github.com/flex-development/mark-tokenizer/commit/25d21f28ea57ac8307a873ee40740f9a7da9370c)] **deps-dev:** bump tsx from 4.22.3 to 4.22.4 ([#356](https://github.com/flex-development/mark-tokenizer/issues/356))

### :robot: Continuous Integration

- [[`069cd19`](https://github.com/flex-development/mark-tokenizer/commit/069cd19d75f35f3496f303d827c7563b742cd8e6)] **deps:** bump actions/checkout from 6.0.2 to 6.0.3 ([#355](https://github.com/flex-development/mark-tokenizer/issues/355))

### :sparkles: Features

- [[`52e9000`](https://github.com/flex-development/mark-tokenizer/commit/52e9000276e22651dfdb3cce13169fba05ad2b2e)] syntax extensions factory

### :bug: Fixes

- [[`cf67bf5`](https://github.com/flex-development/mark-tokenizer/commit/cf67bf558769e9709614672ecf890328269b6b98)] **ts:** `Cannot access ambient const enums when "verbatimModuleSyntax" is enabled`

## [1.0.0-alpha.7](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.6...1.0.0-alpha.7) (2026-06-03)

### ⚠ BREAKING CHANGES

- api improvements

### :package: Build

- [[`7b945cc`](https://github.com/flex-development/mark-tokenizer/commit/7b945ccc58d28715828487120f299aa33469f383)] **deps-dev:** bump @arethetypeswrong/cli from 0.18.2 to 0.18.3 ([#350](https://github.com/flex-development/mark-tokenizer/issues/350))
- [[`6be1e93`](https://github.com/flex-development/mark-tokenizer/commit/6be1e9306977b158a1de441e3026c7706e3277fc)] **deps-dev:** bump @commitlint/cli from 21.0.1 to 21.0.2 in the commitlint group ([#347](https://github.com/flex-development/mark-tokenizer/issues/347))
- [[`356f95e`](https://github.com/flex-development/mark-tokenizer/commit/356f95e307f9cef98446df01b7e4041dabc83d9d)] **deps-dev:** bump cspell from 10.0.0 to 10.0.1 ([#349](https://github.com/flex-development/mark-tokenizer/issues/349))
- [[`7d24745`](https://github.com/flex-development/mark-tokenizer/commit/7d24745326b882e72e6c039c73a3b9c898b40611)] **deps-dev:** bump rollup from 4.60.4 to 4.61.0 ([#351](https://github.com/flex-development/mark-tokenizer/issues/351))
- [[`42a429d`](https://github.com/flex-development/mark-tokenizer/commit/42a429dfaf475025fccf157305aa232074f02fd3)] **deps-dev:** bump the vitest group with 3 updates ([#348](https://github.com/flex-development/mark-tokenizer/issues/348))

### :mechanical_arm: Refactors

- [[`d430997`](https://github.com/flex-development/mark-tokenizer/commit/d430997025c9812f805eec602ed89acaa727bb74)] api improvements

## [1.0.0-alpha.6](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.5...1.0.0-alpha.6) (2026-05-22)

### ⚠ BREAKING CHANGES

- **ts:** `Options#initial` -> `Options#initialize`

### :package: Build

- [[`b1a080e`](https://github.com/flex-development/mark-tokenizer/commit/b1a080e59561016c0e749e362b5f66fa616e0df1)] **deps-dev:** bump rollup from 4.60.3 to 4.60.4 ([#341](https://github.com/flex-development/mark-tokenizer/issues/341))
- [[`bceba21`](https://github.com/flex-development/mark-tokenizer/commit/bceba2191fda94857cf79ca9bb4750541a0667ac)] **deps-dev:** bump the vitest group with 3 updates ([#344](https://github.com/flex-development/mark-tokenizer/issues/344))
- [[`534d992`](https://github.com/flex-development/mark-tokenizer/commit/534d9923e7923669276e25341ad566ae50e386b9)] **ts:** `rewriteRelativeImportExtensions`

### :robot: Continuous Integration

- [[`ea2df98`](https://github.com/flex-development/mark-tokenizer/commit/ea2df9857f2c96349e644f67348c7faaf1026394)] **deps:** bump codecov/codecov-action from 6.0.0 to 6.0.1 ([#342](https://github.com/flex-development/mark-tokenizer/issues/342))

### :pencil: Documentation

- [[`29430db`](https://github.com/flex-development/mark-tokenizer/commit/29430dbe6e8e0bf864187ab4a1466b58e4e13206)] add bundlephobia badges

### :sparkles: Features

- [[`36e3b82`](https://github.com/flex-development/mark-tokenizer/commit/36e3b82c2586bdf8670d8ab74c904d4476046266)] **enums:** `chars.questionMark`, `codes.questionMark`

### :mechanical_arm: Refactors

- [[`43605bc`](https://github.com/flex-development/mark-tokenizer/commit/43605bc5372e208e0b23895a29bd3cf83085565d)] **ts:** `Options#initial` -> `Options#initialize`

## [1.0.0-alpha.5](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.4...1.0.0-alpha.5) (2026-05-14)

### :pencil: Documentation

- [[`004d377`](https://github.com/flex-development/mark-tokenizer/commit/004d377dca15b6d1b34f88437c498b9490cb78a4)] add badges for monthly downloads and install size

### :house_with_garden: Housekeeping

- [[`ccf8145`](https://github.com/flex-development/mark-tokenizer/commit/ccf81457b6b37324af6bd218df40d7b333ad5f6f)] `yarn pack` -> `npm pack`

## [1.0.0-alpha.4](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.3...1.0.0-alpha.4) (2026-05-14)

### :package: Build

- [[`bd3915f`](https://github.com/flex-development/mark-tokenizer/commit/bd3915f0ef315f42951cf7c9b309e67b617e46cc)] remove comments from bundle
- [[`2d349a1`](https://github.com/flex-development/mark-tokenizer/commit/2d349a120726ec91bafd3de4b05c8f5db586f112)] **deps:** bump @flex-development/vfile-location from 1.1.0 to 1.1.1 in the flex-development group ([#334](https://github.com/flex-development/mark-tokenizer/issues/334))
- [[`47ee3ec`](https://github.com/flex-development/mark-tokenizer/commit/47ee3ecb29451f4e846ecc402eb4ac064c6bad6f)] **deps:** bump debug and @types/debug ([#335](https://github.com/flex-development/mark-tokenizer/issues/335))

## [1.0.0-alpha.3](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.1...1.0.0-alpha.3) (2026-05-14)

### :package: Build

- [[`adc0540`](https://github.com/flex-development/mark-tokenizer/commit/adc0540bb94b65e6b23bd843551d71878199e737)] bundle
- [[`6357cb1`](https://github.com/flex-development/mark-tokenizer/commit/6357cb15a3bbcbfaac737a6076900ab32a068cf0)] **deps-dev:** Bump @arethetypeswrong/cli from 0.17.4 to 0.18.0 ([#199](https://github.com/flex-development/mark-tokenizer/issues/199))
- [[`e6c7338`](https://github.com/flex-development/mark-tokenizer/commit/e6c733827977c1037ed7d4fa32ea6613cd1de0bc)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.0 to 0.18.1 ([#201](https://github.com/flex-development/mark-tokenizer/issues/201))
- [[`e3f97bb`](https://github.com/flex-development/mark-tokenizer/commit/e3f97bb270ad159c2bd07642bdaf4fcdc9d3f414)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.1 to 0.18.2 ([#231](https://github.com/flex-development/mark-tokenizer/issues/231))
- [[`be1b223`](https://github.com/flex-development/mark-tokenizer/commit/be1b2232b431f0b2028d3c91222efa5cd56cd9fb)] **deps-dev:** Bump @flex-development/colors from 1.0.1 to 1.0.2 in the flex-development group ([#221](https://github.com/flex-development/mark-tokenizer/issues/221))
- [[`9d57038`](https://github.com/flex-development/mark-tokenizer/commit/9d570384f3a0183d42ae547ad3158299b36ecde9)] **deps-dev:** Bump @flex-development/pathe from 4.0.1 to 4.0.2 in the flex-development group ([#222](https://github.com/flex-development/mark-tokenizer/issues/222))
- [[`542d4ed`](https://github.com/flex-development/mark-tokenizer/commit/542d4edfc8427ae4eeea8bdc77369ac1580bda99)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.2.0 to 4.4.0 ([#218](https://github.com/flex-development/mark-tokenizer/issues/218))
- [[`3d50b0a`](https://github.com/flex-development/mark-tokenizer/commit/3d50b0a1fa1ee117ed84a42ac1f878e9b83bfaec)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.0 to 4.4.1 ([#228](https://github.com/flex-development/mark-tokenizer/issues/228))
- [[`68b77d5`](https://github.com/flex-development/mark-tokenizer/commit/68b77d5266b731df828a8ae727695989ca4246f5)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.1 to 5.2.3 ([#259](https://github.com/flex-development/mark-tokenizer/issues/259))
- [[`c549a3c`](https://github.com/flex-development/mark-tokenizer/commit/c549a3cf27d6723b30b99c4745d10bd034883e60)] **deps-dev:** Bump chai from 5.2.0 to 5.2.1 ([#258](https://github.com/flex-development/mark-tokenizer/issues/258))
- [[`442ba86`](https://github.com/flex-development/mark-tokenizer/commit/442ba86efc0e6b0dd15962d53ea42f9497210e23)] **deps-dev:** Bump cspell from 8.17.5 to 8.18.0 ([#144](https://github.com/flex-development/mark-tokenizer/issues/144))
- [[`48e6ba0`](https://github.com/flex-development/mark-tokenizer/commit/48e6ba0ed6e1b8ecd36062abfb86690c53e0c352)] **deps-dev:** Bump cspell from 8.18.0 to 8.18.1 ([#151](https://github.com/flex-development/mark-tokenizer/issues/151))
- [[`c17c2b2`](https://github.com/flex-development/mark-tokenizer/commit/c17c2b219ff1539fad293863bc5848671ee7fea4)] **deps-dev:** Bump cspell from 8.18.1 to 8.19.0 ([#172](https://github.com/flex-development/mark-tokenizer/issues/172))
- [[`beec3ee`](https://github.com/flex-development/mark-tokenizer/commit/beec3eee20866f1087cf68378197544814fbc005)] **deps-dev:** Bump cspell from 8.19.0 to 8.19.2 ([#174](https://github.com/flex-development/mark-tokenizer/issues/174))
- [[`dde7712`](https://github.com/flex-development/mark-tokenizer/commit/dde7712a753e71517ccc5b6fe33d1a608cc4ed54)] **deps-dev:** Bump cspell from 8.19.2 to 8.19.3 ([#187](https://github.com/flex-development/mark-tokenizer/issues/187))
- [[`576c843`](https://github.com/flex-development/mark-tokenizer/commit/576c843fcf3db6d012e84fd788e9fe4b19da4ab9)] **deps-dev:** Bump cspell from 8.19.3 to 9.0.0 ([#193](https://github.com/flex-development/mark-tokenizer/issues/193))
- [[`b9c3cc9`](https://github.com/flex-development/mark-tokenizer/commit/b9c3cc939878321682e7bee474f5878fbe57c5f8)] **deps-dev:** Bump cspell from 9.0.0 to 9.0.1 ([#198](https://github.com/flex-development/mark-tokenizer/issues/198))
- [[`f39dbe8`](https://github.com/flex-development/mark-tokenizer/commit/f39dbe8ce973ca7257beb42a438b139ff9d7fc63)] **deps-dev:** Bump cspell from 9.0.1 to 9.0.2 ([#214](https://github.com/flex-development/mark-tokenizer/issues/214))
- [[`df20df4`](https://github.com/flex-development/mark-tokenizer/commit/df20df477f5d1319d4d8d87f07c6b4c5ddd9052f)] **deps-dev:** Bump cspell from 9.0.2 to 9.2.0 ([#246](https://github.com/flex-development/mark-tokenizer/issues/246))
- [[`40d0b02`](https://github.com/flex-development/mark-tokenizer/commit/40d0b026a3b706f780037c71df25a77b1a66a5b7)] **deps-dev:** Bump dprint from 0.49.1 to 0.50.0 ([#211](https://github.com/flex-development/mark-tokenizer/issues/211))
- [[`5204846`](https://github.com/flex-development/mark-tokenizer/commit/52048463a5a7485125672c68af056048272f6966)] **deps-dev:** Bump dprint from 0.50.0 to 0.50.1 ([#257](https://github.com/flex-development/mark-tokenizer/issues/257))
- [[`41f1380`](https://github.com/flex-development/mark-tokenizer/commit/41f1380d03775fe7462f3b52b0f1dfbb7658e94d)] **deps-dev:** Bump editorconfig from 2.0.1 to 3.0.0 ([#233](https://github.com/flex-development/mark-tokenizer/issues/233))
- [[`e731127`](https://github.com/flex-development/mark-tokenizer/commit/e73112735cc405e578220e30d4a580efb07d4a89)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.3 to 4.2.4 ([#143](https://github.com/flex-development/mark-tokenizer/issues/143))
- [[`a55cb76`](https://github.com/flex-development/mark-tokenizer/commit/a55cb76e7b5e60cc7c1d75c9998a9642b0f97c31)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.4 to 4.2.5 ([#145](https://github.com/flex-development/mark-tokenizer/issues/145))
- [[`0495e94`](https://github.com/flex-development/mark-tokenizer/commit/0495e949b2ca30c8f3428b6caaa3e96d4dc92f9a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.5 to 4.3.1 ([#150](https://github.com/flex-development/mark-tokenizer/issues/150))
- [[`fe38ab4`](https://github.com/flex-development/mark-tokenizer/commit/fe38ab46a23ebd7325e5b2716e72338b18b9abd0)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.1 to 4.3.2 ([#165](https://github.com/flex-development/mark-tokenizer/issues/165))
- [[`580ed64`](https://github.com/flex-development/mark-tokenizer/commit/580ed64baa8620d78932b73df9ab9b7bff65e795)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.2 to 4.3.3 ([#176](https://github.com/flex-development/mark-tokenizer/issues/176))
- [[`5bc896d`](https://github.com/flex-development/mark-tokenizer/commit/5bc896dd245a8026b46d483c383b769c298b5a7a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.3 to 4.3.4 ([#179](https://github.com/flex-development/mark-tokenizer/issues/179))
- [[`f516a42`](https://github.com/flex-development/mark-tokenizer/commit/f516a428480a14c417d66d29528986879a4bd297)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.4 to 4.3.5 ([#212](https://github.com/flex-development/mark-tokenizer/issues/212))
- [[`0061c4c`](https://github.com/flex-development/mark-tokenizer/commit/0061c4c42e81f3cd61e63e47b84b8cd6f4e84267)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.5 to 4.4.1 ([#217](https://github.com/flex-development/mark-tokenizer/issues/217))
- [[`78de4dd`](https://github.com/flex-development/mark-tokenizer/commit/78de4dd1060b1f918b20ea65aaefeaa075ed8246)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.1 to 4.4.2 ([#226](https://github.com/flex-development/mark-tokenizer/issues/226))
- [[`8674751`](https://github.com/flex-development/mark-tokenizer/commit/8674751c146c85889d16a7bb6a509c0b44b682aa)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.2 to 4.4.3 ([#229](https://github.com/flex-development/mark-tokenizer/issues/229))
- [[`15c8712`](https://github.com/flex-development/mark-tokenizer/commit/15c87128e3098fa3133892bfb41562455e36efa5)] **deps-dev:** Bump eslint-mdx from 3.3.1 to 3.3.2 ([#155](https://github.com/flex-development/mark-tokenizer/issues/155))
- [[`c9ba783`](https://github.com/flex-development/mark-tokenizer/commit/c9ba783677de5c1b5e4ab19ecc0d03bdeff53478)] **deps-dev:** Bump eslint-mdx from 3.3.2 to 3.4.0 ([#161](https://github.com/flex-development/mark-tokenizer/issues/161))
- [[`84cd45a`](https://github.com/flex-development/mark-tokenizer/commit/84cd45ac0b51fadd8360ba610d938dc8e4f98d26)] **deps-dev:** Bump eslint-mdx from 3.4.0 to 3.4.1 ([#181](https://github.com/flex-development/mark-tokenizer/issues/181))
- [[`548197c`](https://github.com/flex-development/mark-tokenizer/commit/548197c860c1807daf632e05e22efc039a6d38fd)] **deps-dev:** Bump eslint-mdx from 3.4.1 to 3.4.2 ([#208](https://github.com/flex-development/mark-tokenizer/issues/208))
- [[`af49ba2`](https://github.com/flex-development/mark-tokenizer/commit/af49ba22d301efa81156d6f21c68ffa067536909)] **deps-dev:** Bump eslint-mdx from 3.4.2 to 3.6.0 ([#241](https://github.com/flex-development/mark-tokenizer/issues/241))
- [[`290f868`](https://github.com/flex-development/mark-tokenizer/commit/290f868ec5d7707f672b6cef9bf9b1e441c6b6b9)] **deps-dev:** Bump eslint-mdx from 3.6.0 to 3.6.2 ([#261](https://github.com/flex-development/mark-tokenizer/issues/261))
- [[`138d2bb`](https://github.com/flex-development/mark-tokenizer/commit/138d2bb6038da87a5bda8def41e35e6dcb4247bf)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.10 to 50.6.11 ([#184](https://github.com/flex-development/mark-tokenizer/issues/184))
- [[`0c4ff79`](https://github.com/flex-development/mark-tokenizer/commit/0c4ff7933c1f49f3020f3e2c4382a127be55691e)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.11 to 50.6.14 ([#202](https://github.com/flex-development/mark-tokenizer/issues/202))
- [[`db71656`](https://github.com/flex-development/mark-tokenizer/commit/db716566ca20e5628fca5ca18fa89caeaeaf7b5d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.14 to 50.6.16 ([#205](https://github.com/flex-development/mark-tokenizer/issues/205))
- [[`d7324d9`](https://github.com/flex-development/mark-tokenizer/commit/d7324d9a578f423c0ae86f18c641804c3582d83d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.16 to 50.6.17 ([#206](https://github.com/flex-development/mark-tokenizer/issues/206))
- [[`1761760`](https://github.com/flex-development/mark-tokenizer/commit/1761760b16e2d8a551fe2427afd43650abe4b9fc)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.17 to 50.7.1 ([#223](https://github.com/flex-development/mark-tokenizer/issues/223))
- [[`3a55802`](https://github.com/flex-development/mark-tokenizer/commit/3a55802a7be752bba4efb2488a1676b7d699fffe)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.9 to 50.6.10 ([#183](https://github.com/flex-development/mark-tokenizer/issues/183))
- [[`7a9ac91`](https://github.com/flex-development/mark-tokenizer/commit/7a9ac91fbad962342fe15674f282cd7db4227c2b)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.7.1 to 50.8.0 ([#232](https://github.com/flex-development/mark-tokenizer/issues/232))
- [[`ed953a7`](https://github.com/flex-development/mark-tokenizer/commit/ed953a7c703a35b81a3a47c037c91f4c06530b22)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.8.0 to 51.0.1 ([#234](https://github.com/flex-development/mark-tokenizer/issues/234))
- [[`f0d1ce0`](https://github.com/flex-development/mark-tokenizer/commit/f0d1ce093359a375fa50feb1b9de918e2df607cb)] **deps-dev:** Bump eslint-plugin-jsdoc from 51.0.1 to 54.1.0 ([#260](https://github.com/flex-development/mark-tokenizer/issues/260))
- [[`cd62b99`](https://github.com/flex-development/mark-tokenizer/commit/cd62b992f4d36e97c5740cccf453ad46366098de)] **deps-dev:** Bump eslint-plugin-jsonc from 2.20.0 to 2.20.1 ([#215](https://github.com/flex-development/mark-tokenizer/issues/215))
- [[`d34646c`](https://github.com/flex-development/mark-tokenizer/commit/d34646c94af479f23e2ba0fcfd4ec22f77ebf951)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.1 to 3.3.2 ([#156](https://github.com/flex-development/mark-tokenizer/issues/156))
- [[`9ffea73`](https://github.com/flex-development/mark-tokenizer/commit/9ffea730861beb956b851330c8d2660a6ea791f1)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.2 to 3.4.0 ([#162](https://github.com/flex-development/mark-tokenizer/issues/162))
- [[`fceed53`](https://github.com/flex-development/mark-tokenizer/commit/fceed5301430d54a057ab4ef0e9a13fe4375515d)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.0 to 3.4.1 ([#182](https://github.com/flex-development/mark-tokenizer/issues/182))
- [[`e23376e`](https://github.com/flex-development/mark-tokenizer/commit/e23376ed47bd7f141314c35401365085b6df65c9)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.1 to 3.4.2 ([#207](https://github.com/flex-development/mark-tokenizer/issues/207))
- [[`ad5e31b`](https://github.com/flex-development/mark-tokenizer/commit/ad5e31bea55c0d129dc143e6bf4d5282206036f5)] **deps-dev:** Bump eslint-plugin-unicorn from 58.0.0 to 59.0.0 ([#186](https://github.com/flex-development/mark-tokenizer/issues/186))
- [[`b6f0087`](https://github.com/flex-development/mark-tokenizer/commit/b6f0087a23a085f312bfa49dc5ad6f2c6be4ac3d)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.0 to 59.0.1 ([#195](https://github.com/flex-development/mark-tokenizer/issues/195))
- [[`d5d033d`](https://github.com/flex-development/mark-tokenizer/commit/d5d033d7cdfae08220a33f51f397b5b31ada1b7b)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.1 to 60.0.0 ([#255](https://github.com/flex-development/mark-tokenizer/issues/255))
- [[`e94fa1b`](https://github.com/flex-development/mark-tokenizer/commit/e94fa1be62ef04b13c127a3132fe45e99ccbe57d)] **deps-dev:** Bump eslint-plugin-yml from 1.17.0 to 1.18.0 ([#180](https://github.com/flex-development/mark-tokenizer/issues/180))
- [[`9a86d12`](https://github.com/flex-development/mark-tokenizer/commit/9a86d1216b80e27c986946b2d18d2d19db1006c2)] **deps-dev:** Bump globals from 16.0.0 to 16.1.0 ([#196](https://github.com/flex-development/mark-tokenizer/issues/196))
- [[`1ca9923`](https://github.com/flex-development/mark-tokenizer/commit/1ca99234dbab61d5e15a8e7d7d0ddffdc4200e85)] **deps-dev:** Bump globals from 16.1.0 to 16.2.0 ([#216](https://github.com/flex-development/mark-tokenizer/issues/216))
- [[`96e807e`](https://github.com/flex-development/mark-tokenizer/commit/96e807e1b278a321cd1a39e3ba8e431af109f0a4)] **deps-dev:** Bump globals from 16.2.0 to 16.3.0 ([#247](https://github.com/flex-development/mark-tokenizer/issues/247))
- [[`0c13957`](https://github.com/flex-development/mark-tokenizer/commit/0c1395735a194a0493f808957909bbc218d0ae1d)] **deps-dev:** Bump remark-lint-no-unused-definitions from 4.0.1 to 4.0.2 in the remark group ([#167](https://github.com/flex-development/mark-tokenizer/issues/167))
- [[`8010d52`](https://github.com/flex-development/mark-tokenizer/commit/8010d5260281ff5c96e8de27633daa8e8c2427ea)] **deps-dev:** Bump sh-syntax from 0.4.2 to 0.5.1 ([#158](https://github.com/flex-development/mark-tokenizer/issues/158))
- [[`2307a35`](https://github.com/flex-development/mark-tokenizer/commit/2307a352ecb5a17f1db8d331ab63945a594add4b)] **deps-dev:** Bump sh-syntax from 0.5.1 to 0.5.6 ([#166](https://github.com/flex-development/mark-tokenizer/issues/166))
- [[`009e757`](https://github.com/flex-development/mark-tokenizer/commit/009e75775839bda794ccc2322be2859c46ca88f4)] **deps-dev:** Bump sh-syntax from 0.5.6 to 0.5.7 ([#175](https://github.com/flex-development/mark-tokenizer/issues/175))
- [[`c5f421e`](https://github.com/flex-development/mark-tokenizer/commit/c5f421ea17e6a8dd7f373432c27ba68248d914bd)] **deps-dev:** Bump sh-syntax from 0.5.7 to 0.5.8 ([#213](https://github.com/flex-development/mark-tokenizer/issues/213))
- [[`720b319`](https://github.com/flex-development/mark-tokenizer/commit/720b31943b62365296e91fe937aa03b6b9f9cb66)] **deps-dev:** Bump the commitlint group with 2 updates ([#197](https://github.com/flex-development/mark-tokenizer/issues/197))
- [[`cb8a6de`](https://github.com/flex-development/mark-tokenizer/commit/cb8a6de9ae1ff12f8e6a1943692afb02964f13af)] **deps-dev:** Bump the eslint group with 2 updates ([#160](https://github.com/flex-development/mark-tokenizer/issues/160))
- [[`71ed8ae`](https://github.com/flex-development/mark-tokenizer/commit/71ed8aefc99b1c7a17864cb8b50d1d6ce287f3a7)] **deps-dev:** Bump the eslint group with 2 updates ([#173](https://github.com/flex-development/mark-tokenizer/issues/173))
- [[`ceec22c`](https://github.com/flex-development/mark-tokenizer/commit/ceec22c6efebafd1653c7ffc2f9ec92ec35d7c55)] **deps-dev:** Bump the eslint group with 2 updates ([#177](https://github.com/flex-development/mark-tokenizer/issues/177))
- [[`883e221`](https://github.com/flex-development/mark-tokenizer/commit/883e221f4e2b8417dd61dbe5356df2b9c9e3e208)] **deps-dev:** Bump the eslint group with 2 updates ([#191](https://github.com/flex-development/mark-tokenizer/issues/191))
- [[`1f4aa6c`](https://github.com/flex-development/mark-tokenizer/commit/1f4aa6c2d6742182252addc48ce9ba73ace385cd)] **deps-dev:** Bump the eslint group with 2 updates ([#210](https://github.com/flex-development/mark-tokenizer/issues/210))
- [[`26648b7`](https://github.com/flex-development/mark-tokenizer/commit/26648b715d92c46f6295809b165ce10e64bffaa5)] **deps-dev:** Bump the eslint group with 2 updates ([#224](https://github.com/flex-development/mark-tokenizer/issues/224))
- [[`00c6935`](https://github.com/flex-development/mark-tokenizer/commit/00c69359cff08d28769527b845b8b01a06acaedd)] **deps-dev:** Bump the eslint group with 2 updates ([#236](https://github.com/flex-development/mark-tokenizer/issues/236))
- [[`c6cf3ef`](https://github.com/flex-development/mark-tokenizer/commit/c6cf3ef4b762dae74e9edc85640550b048957da9)] **deps-dev:** Bump the eslint group with 2 updates ([#243](https://github.com/flex-development/mark-tokenizer/issues/243))
- [[`e03bd16`](https://github.com/flex-development/mark-tokenizer/commit/e03bd16ab6e9c5a770f76e746752937527c2f347)] **deps-dev:** Bump the remark group with 2 updates ([#164](https://github.com/flex-development/mark-tokenizer/issues/164))
- [[`9e164f5`](https://github.com/flex-development/mark-tokenizer/commit/9e164f5b4f3c7f9bb7d9ae86193e04fbc7425a88)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#153](https://github.com/flex-development/mark-tokenizer/issues/153))
- [[`c9853b5`](https://github.com/flex-development/mark-tokenizer/commit/c9853b5515f5b982c1cd2ce4bb028a4872dad646)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#163](https://github.com/flex-development/mark-tokenizer/issues/163))
- [[`553f03b`](https://github.com/flex-development/mark-tokenizer/commit/553f03bf53642af5c73ae7c69dcb765a606b3aca)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#171](https://github.com/flex-development/mark-tokenizer/issues/171))
- [[`09cdd67`](https://github.com/flex-development/mark-tokenizer/commit/09cdd671db2c1ebd6b6960a892bf7763e5f8a25c)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#178](https://github.com/flex-development/mark-tokenizer/issues/178))
- [[`8aaafff`](https://github.com/flex-development/mark-tokenizer/commit/8aaafffaab6d69019df5b313edb365224237120f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#185](https://github.com/flex-development/mark-tokenizer/issues/185))
- [[`cafac87`](https://github.com/flex-development/mark-tokenizer/commit/cafac87c039ac14394d874526e4b439a0f9e707b)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#194](https://github.com/flex-development/mark-tokenizer/issues/194))
- [[`a33e327`](https://github.com/flex-development/mark-tokenizer/commit/a33e3271972b8b85d706579239ee5948032577e1)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#203](https://github.com/flex-development/mark-tokenizer/issues/203))
- [[`2ab54e9`](https://github.com/flex-development/mark-tokenizer/commit/2ab54e97f528583454e7b9ecb744776fecafac17)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#220](https://github.com/flex-development/mark-tokenizer/issues/220))
- [[`c59d771`](https://github.com/flex-development/mark-tokenizer/commit/c59d771df03edb7f5bc9d8b94d52df00eddfb3a2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#227](https://github.com/flex-development/mark-tokenizer/issues/227))
- [[`a34ce83`](https://github.com/flex-development/mark-tokenizer/commit/a34ce83665d1cfde0cb031eddf689577affd2477)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#230](https://github.com/flex-development/mark-tokenizer/issues/230))
- [[`5c51113`](https://github.com/flex-development/mark-tokenizer/commit/5c51113da911a6620ecdd1b2319b6ce6cd347931)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#256](https://github.com/flex-development/mark-tokenizer/issues/256))
- [[`d2172ba`](https://github.com/flex-development/mark-tokenizer/commit/d2172ba8c60936b5b8969d47c5c79c553105f2b4)] **deps-dev:** Bump typescript from 5.8.2 to 5.8.3 ([#159](https://github.com/flex-development/mark-tokenizer/issues/159))
- [[`1da9863`](https://github.com/flex-development/mark-tokenizer/commit/1da98633ceac4df88dc6ca3108dc6862dc65305b)] **deps:** Bump debug from 4.4.0 to 4.4.1 ([#204](https://github.com/flex-development/mark-tokenizer/issues/204))
- [[`4b919d4`](https://github.com/flex-development/mark-tokenizer/commit/4b919d430b3d7a0f226e815e4c132a644480e3b7)] **deps:** bump js-yaml from 4.1.0 to 4.1.1 ([#281](https://github.com/flex-development/mark-tokenizer/issues/281))
- [[`25d4b1a`](https://github.com/flex-development/mark-tokenizer/commit/25d4b1a3ca10efb2c1cfab39e47bb198672bd415)] **deps:** bump lodash from 4.17.21 to 4.17.23 ([#300](https://github.com/flex-development/mark-tokenizer/issues/300))
- [[`3e518e5`](https://github.com/flex-development/mark-tokenizer/commit/3e518e5ae43e24b27a9c216ae54721263a2593d0)] **deps:** bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#286](https://github.com/flex-development/mark-tokenizer/issues/286))
- [[`096f93a`](https://github.com/flex-development/mark-tokenizer/commit/096f93a6f6986f2b8febcbb95f3a1d3715f1bcd0)] **deps:** bump rollup from 4.35.0 to 4.59.0 ([#305](https://github.com/flex-development/mark-tokenizer/issues/305))
- [[`1b6a2b8`](https://github.com/flex-development/mark-tokenizer/commit/1b6a2b8617cbeb50913d002c55e1edb2cf8ce803)] **deps:** bump validator from 13.11.0 to 13.15.20 ([#278](https://github.com/flex-development/mark-tokenizer/issues/278))
- [[`5e7a832`](https://github.com/flex-development/mark-tokenizer/commit/5e7a8327af456322041d38ac66545048f3b2759f)] **deps:** bump validator from 13.15.20 to 13.15.23 ([#287](https://github.com/flex-development/mark-tokenizer/issues/287))
- [[`afeb905`](https://github.com/flex-development/mark-tokenizer/commit/afeb90584ed9bf7b7699da5b89ecef5c37d6745d)] **deps:** Bump vite from 6.2.3 to 6.2.4 ([#152](https://github.com/flex-development/mark-tokenizer/issues/152))
- [[`e67e6dc`](https://github.com/flex-development/mark-tokenizer/commit/e67e6dc5d15afb3fc1b12fd76f7beff5f517017f)] **deps:** Bump vite from 6.2.4 to 6.2.5 ([#157](https://github.com/flex-development/mark-tokenizer/issues/157))
- [[`71bf1ab`](https://github.com/flex-development/mark-tokenizer/commit/71bf1ab8e6ffbe3e9c425b82d3a2781fb6ef85d6)] **deps:** Bump vite from 6.2.5 to 6.2.6 ([#168](https://github.com/flex-development/mark-tokenizer/issues/168))

### :robot: Continuous Integration

- [[`ce240cb`](https://github.com/flex-development/mark-tokenizer/commit/ce240cbc0d2014b37087ed7efb79a7a5e2cb0d4a)] **deps:** bump actions/add-to-project from 1.0.2 to 2.0.0 ([#327](https://github.com/flex-development/mark-tokenizer/issues/327))
- [[`4a5ee0e`](https://github.com/flex-development/mark-tokenizer/commit/4a5ee0e52b917d06bf2d5fefb960c15fb806b71c)] **deps:** Bump actions/cache from 4.2.3 to 4.2.4 ([#250](https://github.com/flex-development/mark-tokenizer/issues/250))
- [[`abda7de`](https://github.com/flex-development/mark-tokenizer/commit/abda7de82bc12a0dc4cc84f76e73e355ab8e229e)] **deps:** bump actions/cache from 4.2.4 to 4.3.0 ([#274](https://github.com/flex-development/mark-tokenizer/issues/274))
- [[`8fff496`](https://github.com/flex-development/mark-tokenizer/commit/8fff496bd5a365217616e3ef31524aaa38e0bf71)] **deps:** bump actions/cache from 4.3.0 to 5.0.0 ([#294](https://github.com/flex-development/mark-tokenizer/issues/294))
- [[`d63f790`](https://github.com/flex-development/mark-tokenizer/commit/d63f7901549db3938a033d2c47a5dde147675248)] **deps:** bump actions/cache from 5.0.0 to 5.0.1 ([#296](https://github.com/flex-development/mark-tokenizer/issues/296))
- [[`a5cb73b`](https://github.com/flex-development/mark-tokenizer/commit/a5cb73b5a211a01f6ed5916dca74ffe5d0b8d883)] **deps:** bump actions/cache from 5.0.1 to 5.0.2 ([#299](https://github.com/flex-development/mark-tokenizer/issues/299))
- [[`70db59e`](https://github.com/flex-development/mark-tokenizer/commit/70db59e9f7e8ce0dfc893a4be5a529bd8d775da3)] **deps:** bump actions/cache from 5.0.2 to 5.0.3 ([#303](https://github.com/flex-development/mark-tokenizer/issues/303))
- [[`d10e99f`](https://github.com/flex-development/mark-tokenizer/commit/d10e99f4b457253e367c5e17940a3b15aead3586)] **deps:** bump actions/cache from 5.0.3 to 5.0.4 ([#310](https://github.com/flex-development/mark-tokenizer/issues/310))
- [[`193eb61`](https://github.com/flex-development/mark-tokenizer/commit/193eb615f88d0b3f7daf335e3ae555804b39d67d)] **deps:** bump actions/cache from 5.0.4 to 5.0.5 ([#322](https://github.com/flex-development/mark-tokenizer/issues/322))
- [[`959f5b1`](https://github.com/flex-development/mark-tokenizer/commit/959f5b1ce67c8c8b3cf07015e84445fb5aef4b32)] **deps:** Bump actions/checkout from 4.2.2 to 5.0.0 ([#253](https://github.com/flex-development/mark-tokenizer/issues/253))
- [[`a56503b`](https://github.com/flex-development/mark-tokenizer/commit/a56503bd54ea806c9710613c8e9f314790bc6a74)] **deps:** bump actions/checkout from 5.0.0 to 5.0.1 ([#282](https://github.com/flex-development/mark-tokenizer/issues/282))
- [[`0639cb5`](https://github.com/flex-development/mark-tokenizer/commit/0639cb5a8ba7032c9bd0dd053b4d5bf8793244ae)] **deps:** bump actions/checkout from 5.0.1 to 6.0.0 ([#284](https://github.com/flex-development/mark-tokenizer/issues/284))
- [[`6679a2a`](https://github.com/flex-development/mark-tokenizer/commit/6679a2a2a91b1e3d93aca2324545fd62f2302e48)] **deps:** bump actions/checkout from 6.0.0 to 6.0.1 ([#289](https://github.com/flex-development/mark-tokenizer/issues/289))
- [[`c33b2d4`](https://github.com/flex-development/mark-tokenizer/commit/c33b2d4b29c32ecffb2faae63fefd739404048e7)] **deps:** bump actions/checkout from 6.0.1 to 6.0.2 ([#301](https://github.com/flex-development/mark-tokenizer/issues/301))
- [[`7415a13`](https://github.com/flex-development/mark-tokenizer/commit/7415a13ba1d202f775ec291fae782921afaae115)] **deps:** Bump actions/create-github-app-token from 1.11.7 to 1.12.0 ([#146](https://github.com/flex-development/mark-tokenizer/issues/146))
- [[`1ac4292`](https://github.com/flex-development/mark-tokenizer/commit/1ac429297220b1bb1c1c15abacc86ec71c1fa2fd)] **deps:** Bump actions/create-github-app-token from 1.12.0 to 2.0.2 ([#154](https://github.com/flex-development/mark-tokenizer/issues/154))
- [[`e7c1fe8`](https://github.com/flex-development/mark-tokenizer/commit/e7c1fe856abeb6bfe67dcebb0c8f70798e763627)] **deps:** Bump actions/create-github-app-token from 2.0.2 to 2.0.3 ([#190](https://github.com/flex-development/mark-tokenizer/issues/190))
- [[`02d8522`](https://github.com/flex-development/mark-tokenizer/commit/02d8522beb8b9683fc7af996fb6380145fa82e70)] **deps:** Bump actions/create-github-app-token from 2.0.3 to 2.0.6 ([#192](https://github.com/flex-development/mark-tokenizer/issues/192))
- [[`4427d16`](https://github.com/flex-development/mark-tokenizer/commit/4427d162468d0834f5a1828ca31b065bcbfb1c4d)] **deps:** Bump actions/create-github-app-token from 2.0.6 to 2.1.1 ([#254](https://github.com/flex-development/mark-tokenizer/issues/254))
- [[`2f974dc`](https://github.com/flex-development/mark-tokenizer/commit/2f974dc3f471fff1dda1c17f25d14a0a12b4b84a)] **deps:** bump actions/create-github-app-token from 2.1.1 to 2.1.4 ([#271](https://github.com/flex-development/mark-tokenizer/issues/271))
- [[`533f2bb`](https://github.com/flex-development/mark-tokenizer/commit/533f2bbd9fd2a1301e3af9a07fbb1d70a63f0d99)] **deps:** bump actions/create-github-app-token from 2.1.4 to 2.2.0 ([#285](https://github.com/flex-development/mark-tokenizer/issues/285))
- [[`a5a5f51`](https://github.com/flex-development/mark-tokenizer/commit/a5a5f5178175f3f58fac94371d118dc99d933a11)] **deps:** bump actions/create-github-app-token from 2.2.0 to 2.2.1 ([#291](https://github.com/flex-development/mark-tokenizer/issues/291))
- [[`18383ac`](https://github.com/flex-development/mark-tokenizer/commit/18383ac6e0e34dda9372d10a428040fc3943a422)] **deps:** bump actions/create-github-app-token from 2.2.1 to 3.0.0 ([#309](https://github.com/flex-development/mark-tokenizer/issues/309))
- [[`25678d5`](https://github.com/flex-development/mark-tokenizer/commit/25678d5d9be262b6175462bae6cc71dc3b5502fa)] **deps:** bump actions/create-github-app-token from 3.0.0 to 3.1.1 ([#320](https://github.com/flex-development/mark-tokenizer/issues/320))
- [[`70e4f9b`](https://github.com/flex-development/mark-tokenizer/commit/70e4f9bf13116273ba59a8ea82ebd943139ccb89)] **deps:** bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#328](https://github.com/flex-development/mark-tokenizer/issues/328))
- [[`7fae9c7`](https://github.com/flex-development/mark-tokenizer/commit/7fae9c72932864b2e697c9b1edc3bfdc7ef3e85e)] **deps:** bump actions/github-script from 7.0.1 to 8.0.0 ([#267](https://github.com/flex-development/mark-tokenizer/issues/267))
- [[`2d37fff`](https://github.com/flex-development/mark-tokenizer/commit/2d37fff617e55373b500c6c1f5fc35e0c9b44090)] **deps:** bump actions/github-script from 8.0.0 to 9.0.0 ([#319](https://github.com/flex-development/mark-tokenizer/issues/319))
- [[`2091fbe`](https://github.com/flex-development/mark-tokenizer/commit/2091fbe462cbdd95c14b31f84d90875b9e098e1b)] **deps:** Bump actions/setup-node from 4.3.0 to 4.4.0 ([#169](https://github.com/flex-development/mark-tokenizer/issues/169))
- [[`36b2dfc`](https://github.com/flex-development/mark-tokenizer/commit/36b2dfcae1bfd844b68d8e88449b40482ba18c6d)] **deps:** bump actions/setup-node from 4.4.0 to 6.0.0 ([#275](https://github.com/flex-development/mark-tokenizer/issues/275))
- [[`8bb0c06`](https://github.com/flex-development/mark-tokenizer/commit/8bb0c06bb4fc18bde36ba46d86832853e640c047)] **deps:** bump actions/setup-node from 6.0.0 to 6.1.0 ([#288](https://github.com/flex-development/mark-tokenizer/issues/288))
- [[`3e7091f`](https://github.com/flex-development/mark-tokenizer/commit/3e7091fcad07ee5be58279341ea4fe8dd6b65b1b)] **deps:** bump actions/setup-node from 6.1.0 to 6.2.0 ([#298](https://github.com/flex-development/mark-tokenizer/issues/298))
- [[`e095724`](https://github.com/flex-development/mark-tokenizer/commit/e095724f20da04caa27db29a01ea0cb8cc58ae00)] **deps:** bump actions/setup-node from 6.2.0 to 6.3.0 ([#308](https://github.com/flex-development/mark-tokenizer/issues/308))
- [[`2811ac7`](https://github.com/flex-development/mark-tokenizer/commit/2811ac797f053625d7b92f4dafb94a289560bd8a)] **deps:** bump actions/setup-node from 6.3.0 to 6.4.0 ([#323](https://github.com/flex-development/mark-tokenizer/issues/323))
- [[`abd1225`](https://github.com/flex-development/mark-tokenizer/commit/abd12258613740569f805105e19f8ac2b0f9aa3d)] **deps:** bump actions/upload-artifact from 4.6.2 to 5.0.0 ([#277](https://github.com/flex-development/mark-tokenizer/issues/277))
- [[`707f8ea`](https://github.com/flex-development/mark-tokenizer/commit/707f8ea261528dde89bf465805fc61edd69db15f)] **deps:** bump actions/upload-artifact from 5.0.0 to 6.0.0 ([#295](https://github.com/flex-development/mark-tokenizer/issues/295))
- [[`7b18066`](https://github.com/flex-development/mark-tokenizer/commit/7b180664c035844a52a85187df0100a25aa686b4)] **deps:** bump actions/upload-artifact from 6.0.0 to 7.0.0 ([#306](https://github.com/flex-development/mark-tokenizer/issues/306))
- [[`0f6ce53`](https://github.com/flex-development/mark-tokenizer/commit/0f6ce5331f885c6cd8925a15b231eb8cb8cb8fd1)] **deps:** bump actions/upload-artifact from 7.0.0 to 7.0.1 ([#321](https://github.com/flex-development/mark-tokenizer/issues/321))
- [[`6bee6fd`](https://github.com/flex-development/mark-tokenizer/commit/6bee6fd0b7428821cbfd70a6504e0e89d3b102d6)] **deps:** bump andstor/file-existence-action from 3.0.0 to 3.1.0 ([#316](https://github.com/flex-development/mark-tokenizer/issues/316))
- [[`a7b6e4d`](https://github.com/flex-development/mark-tokenizer/commit/a7b6e4d73b095b69f42704d99efb3d82e9a1f0ce)] **deps:** Bump codecov/codecov-action from 5.4.0 to 5.4.2 ([#170](https://github.com/flex-development/mark-tokenizer/issues/170))
- [[`65351f0`](https://github.com/flex-development/mark-tokenizer/commit/65351f0226b1c4db896ec4cbf69d2d6ee3346f8a)] **deps:** Bump codecov/codecov-action from 5.4.2 to 5.4.3 ([#209](https://github.com/flex-development/mark-tokenizer/issues/209))
- [[`e25f9d1`](https://github.com/flex-development/mark-tokenizer/commit/e25f9d1308f7b9f5ccf907d3f790b52f270771cb)] **deps:** Bump codecov/codecov-action from 5.4.3 to 5.5.0 ([#264](https://github.com/flex-development/mark-tokenizer/issues/264))
- [[`a7496fd`](https://github.com/flex-development/mark-tokenizer/commit/a7496fd4b669351b176508f56922fd0bbd3947d2)] **deps:** bump codecov/codecov-action from 5.5.0 to 5.5.1 ([#268](https://github.com/flex-development/mark-tokenizer/issues/268))
- [[`512a4c1`](https://github.com/flex-development/mark-tokenizer/commit/512a4c1c59c4fffa096c2a9c2936b344b121c3c4)] **deps:** bump codecov/codecov-action from 5.5.1 to 5.5.2 ([#292](https://github.com/flex-development/mark-tokenizer/issues/292))
- [[`920c467`](https://github.com/flex-development/mark-tokenizer/commit/920c4676881fc6067d928baa935ba34a04e9bd5b)] **deps:** bump codecov/codecov-action from 5.5.2 to 5.5.3 ([#311](https://github.com/flex-development/mark-tokenizer/issues/311))
- [[`f68c7ea`](https://github.com/flex-development/mark-tokenizer/commit/f68c7ea0be1e73a3db14b557e1528eb006e56b0b)] **deps:** bump codecov/codecov-action from 5.5.3 to 6.0.0 ([#314](https://github.com/flex-development/mark-tokenizer/issues/314))
- [[`eda9f14`](https://github.com/flex-development/mark-tokenizer/commit/eda9f1400dbd58f4873e39676d8241ab88dfd973)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.2.0 to 6.3.0 ([#148](https://github.com/flex-development/mark-tokenizer/issues/148))
- [[`626c06e`](https://github.com/flex-development/mark-tokenizer/commit/626c06e3146ae244329e48ee1b86aac46b8dc127)] **deps:** bump crazy-max/ghaction-import-gpg from 6.3.0 to 7.0.0 ([#307](https://github.com/flex-development/mark-tokenizer/issues/307))
- [[`a13a202`](https://github.com/flex-development/mark-tokenizer/commit/a13a202b63b850acd5d3aeaec282a4d95d0af22a)] **deps:** Bump GitGuardian/ggshield-action from 1.37.0 to 1.38.0 ([#147](https://github.com/flex-development/mark-tokenizer/issues/147))
- [[`41280ad`](https://github.com/flex-development/mark-tokenizer/commit/41280adb82602d0943fa313a28bbafc988239c38)] **deps:** Bump GitGuardian/ggshield-action from 1.38.0 to 1.39.0 ([#188](https://github.com/flex-development/mark-tokenizer/issues/188))
- [[`950d496`](https://github.com/flex-development/mark-tokenizer/commit/950d496fd29e8489c6e6559b16cbd7e7879bee99)] **deps:** Bump GitGuardian/ggshield-action from 1.39.0 to 1.41.0 ([#240](https://github.com/flex-development/mark-tokenizer/issues/240))
- [[`62e264a`](https://github.com/flex-development/mark-tokenizer/commit/62e264a2e924d954bd681aa91a3b2accdbe56227)] **deps:** Bump GitGuardian/ggshield-action from 1.41.0 to 1.42.0 ([#249](https://github.com/flex-development/mark-tokenizer/issues/249))
- [[`f4bf9f8`](https://github.com/flex-development/mark-tokenizer/commit/f4bf9f8b0f69e5db51d17a7d94c8fa9d9e6b0c68)] **deps:** bump GitGuardian/ggshield-action from 1.42.0 to 1.43.0 ([#265](https://github.com/flex-development/mark-tokenizer/issues/265))
- [[`3889d58`](https://github.com/flex-development/mark-tokenizer/commit/3889d5860811675692d9ba1e807ab8dda6a9cc61)] **deps:** bump GitGuardian/ggshield-action from 1.43.0 to 1.44.0 ([#279](https://github.com/flex-development/mark-tokenizer/issues/279))
- [[`db76cd0`](https://github.com/flex-development/mark-tokenizer/commit/db76cd03c4621ab7f576b1d0fec18fba69f34d3a)] **deps:** bump GitGuardian/ggshield-action from 1.44.0 to 1.45.0 ([#283](https://github.com/flex-development/mark-tokenizer/issues/283))
- [[`68cff29`](https://github.com/flex-development/mark-tokenizer/commit/68cff295bc65ba9042ef5ef8f6aafba0f892427b)] **deps:** bump GitGuardian/ggshield-action from 1.45.0 to 1.46.0 ([#297](https://github.com/flex-development/mark-tokenizer/issues/297))
- [[`8bae128`](https://github.com/flex-development/mark-tokenizer/commit/8bae128582d8f165a64364500628e7e29e2f6e2f)] **deps:** bump GitGuardian/ggshield-action from 1.46.0 to 1.47.0 ([#302](https://github.com/flex-development/mark-tokenizer/issues/302))
- [[`308dba3`](https://github.com/flex-development/mark-tokenizer/commit/308dba3e4f36a389c365e81d1c35c1f4814fbc7e)] **deps:** bump GitGuardian/ggshield-action from 1.47.0 to 1.48.0 ([#304](https://github.com/flex-development/mark-tokenizer/issues/304))
- [[`664c6ef`](https://github.com/flex-development/mark-tokenizer/commit/664c6ef9658a150ce7e94341fcfedb555c4948ce)] **deps:** bump GitGuardian/ggshield-action from 1.48.0 to 1.49.0 ([#315](https://github.com/flex-development/mark-tokenizer/issues/315))
- [[`85063ce`](https://github.com/flex-development/mark-tokenizer/commit/85063cef550420b3f46d0d698d1020c9d6eb5afd)] **deps:** bump GitGuardian/ggshield-action from 1.49.0 to 1.50.0 ([#324](https://github.com/flex-development/mark-tokenizer/issues/324))
- [[`9b5411b`](https://github.com/flex-development/mark-tokenizer/commit/9b5411b691f92a50e06bbf78bc5fbff4910baa89)] **deps:** bump GitGuardian/ggshield-action from 1.50.0 to 1.50.3 ([#326](https://github.com/flex-development/mark-tokenizer/issues/326))
- [[`90b960f`](https://github.com/flex-development/mark-tokenizer/commit/90b960f5cb1e361ed29f9220b51e19d7e077da8e)] **deps:** bump kaisugi/action-regex-match from 1.0.1 to 1.0.2 ([#290](https://github.com/flex-development/mark-tokenizer/issues/290))
- [[`86dae7e`](https://github.com/flex-development/mark-tokenizer/commit/86dae7e7af478af05885a86688c4d82861ec8c52)] **deps:** bump octokit/graphql-action from 2.3.2 to 3.0.0 ([#280](https://github.com/flex-development/mark-tokenizer/issues/280))
- [[`ef29917`](https://github.com/flex-development/mark-tokenizer/commit/ef299172e33da8dc0c794e488b30163349edd527)] **deps:** bump octokit/graphql-action from 3.0.0 to 3.0.2 ([#293](https://github.com/flex-development/mark-tokenizer/issues/293))

### :house_with_garden: Housekeeping

- [[`af7d16c`](https://github.com/flex-development/mark-tokenizer/commit/af7d16c4f99e58fda055bb29916f8746df581df3)] remove `.npmrc`

## [1.0.0-alpha.2](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.1...1.0.0-alpha.2) (2026-05-14)

### :package: Build

- [[`adc0540`](https://github.com/flex-development/mark-tokenizer/commit/adc0540bb94b65e6b23bd843551d71878199e737)] bundle
- [[`6357cb1`](https://github.com/flex-development/mark-tokenizer/commit/6357cb15a3bbcbfaac737a6076900ab32a068cf0)] **deps-dev:** Bump @arethetypeswrong/cli from 0.17.4 to 0.18.0 ([#199](https://github.com/flex-development/mark-tokenizer/issues/199))
- [[`e6c7338`](https://github.com/flex-development/mark-tokenizer/commit/e6c733827977c1037ed7d4fa32ea6613cd1de0bc)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.0 to 0.18.1 ([#201](https://github.com/flex-development/mark-tokenizer/issues/201))
- [[`e3f97bb`](https://github.com/flex-development/mark-tokenizer/commit/e3f97bb270ad159c2bd07642bdaf4fcdc9d3f414)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.1 to 0.18.2 ([#231](https://github.com/flex-development/mark-tokenizer/issues/231))
- [[`be1b223`](https://github.com/flex-development/mark-tokenizer/commit/be1b2232b431f0b2028d3c91222efa5cd56cd9fb)] **deps-dev:** Bump @flex-development/colors from 1.0.1 to 1.0.2 in the flex-development group ([#221](https://github.com/flex-development/mark-tokenizer/issues/221))
- [[`9d57038`](https://github.com/flex-development/mark-tokenizer/commit/9d570384f3a0183d42ae547ad3158299b36ecde9)] **deps-dev:** Bump @flex-development/pathe from 4.0.1 to 4.0.2 in the flex-development group ([#222](https://github.com/flex-development/mark-tokenizer/issues/222))
- [[`542d4ed`](https://github.com/flex-development/mark-tokenizer/commit/542d4edfc8427ae4eeea8bdc77369ac1580bda99)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.2.0 to 4.4.0 ([#218](https://github.com/flex-development/mark-tokenizer/issues/218))
- [[`3d50b0a`](https://github.com/flex-development/mark-tokenizer/commit/3d50b0a1fa1ee117ed84a42ac1f878e9b83bfaec)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.0 to 4.4.1 ([#228](https://github.com/flex-development/mark-tokenizer/issues/228))
- [[`68b77d5`](https://github.com/flex-development/mark-tokenizer/commit/68b77d5266b731df828a8ae727695989ca4246f5)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.1 to 5.2.3 ([#259](https://github.com/flex-development/mark-tokenizer/issues/259))
- [[`c549a3c`](https://github.com/flex-development/mark-tokenizer/commit/c549a3cf27d6723b30b99c4745d10bd034883e60)] **deps-dev:** Bump chai from 5.2.0 to 5.2.1 ([#258](https://github.com/flex-development/mark-tokenizer/issues/258))
- [[`442ba86`](https://github.com/flex-development/mark-tokenizer/commit/442ba86efc0e6b0dd15962d53ea42f9497210e23)] **deps-dev:** Bump cspell from 8.17.5 to 8.18.0 ([#144](https://github.com/flex-development/mark-tokenizer/issues/144))
- [[`48e6ba0`](https://github.com/flex-development/mark-tokenizer/commit/48e6ba0ed6e1b8ecd36062abfb86690c53e0c352)] **deps-dev:** Bump cspell from 8.18.0 to 8.18.1 ([#151](https://github.com/flex-development/mark-tokenizer/issues/151))
- [[`c17c2b2`](https://github.com/flex-development/mark-tokenizer/commit/c17c2b219ff1539fad293863bc5848671ee7fea4)] **deps-dev:** Bump cspell from 8.18.1 to 8.19.0 ([#172](https://github.com/flex-development/mark-tokenizer/issues/172))
- [[`beec3ee`](https://github.com/flex-development/mark-tokenizer/commit/beec3eee20866f1087cf68378197544814fbc005)] **deps-dev:** Bump cspell from 8.19.0 to 8.19.2 ([#174](https://github.com/flex-development/mark-tokenizer/issues/174))
- [[`dde7712`](https://github.com/flex-development/mark-tokenizer/commit/dde7712a753e71517ccc5b6fe33d1a608cc4ed54)] **deps-dev:** Bump cspell from 8.19.2 to 8.19.3 ([#187](https://github.com/flex-development/mark-tokenizer/issues/187))
- [[`576c843`](https://github.com/flex-development/mark-tokenizer/commit/576c843fcf3db6d012e84fd788e9fe4b19da4ab9)] **deps-dev:** Bump cspell from 8.19.3 to 9.0.0 ([#193](https://github.com/flex-development/mark-tokenizer/issues/193))
- [[`b9c3cc9`](https://github.com/flex-development/mark-tokenizer/commit/b9c3cc939878321682e7bee474f5878fbe57c5f8)] **deps-dev:** Bump cspell from 9.0.0 to 9.0.1 ([#198](https://github.com/flex-development/mark-tokenizer/issues/198))
- [[`f39dbe8`](https://github.com/flex-development/mark-tokenizer/commit/f39dbe8ce973ca7257beb42a438b139ff9d7fc63)] **deps-dev:** Bump cspell from 9.0.1 to 9.0.2 ([#214](https://github.com/flex-development/mark-tokenizer/issues/214))
- [[`df20df4`](https://github.com/flex-development/mark-tokenizer/commit/df20df477f5d1319d4d8d87f07c6b4c5ddd9052f)] **deps-dev:** Bump cspell from 9.0.2 to 9.2.0 ([#246](https://github.com/flex-development/mark-tokenizer/issues/246))
- [[`40d0b02`](https://github.com/flex-development/mark-tokenizer/commit/40d0b026a3b706f780037c71df25a77b1a66a5b7)] **deps-dev:** Bump dprint from 0.49.1 to 0.50.0 ([#211](https://github.com/flex-development/mark-tokenizer/issues/211))
- [[`5204846`](https://github.com/flex-development/mark-tokenizer/commit/52048463a5a7485125672c68af056048272f6966)] **deps-dev:** Bump dprint from 0.50.0 to 0.50.1 ([#257](https://github.com/flex-development/mark-tokenizer/issues/257))
- [[`41f1380`](https://github.com/flex-development/mark-tokenizer/commit/41f1380d03775fe7462f3b52b0f1dfbb7658e94d)] **deps-dev:** Bump editorconfig from 2.0.1 to 3.0.0 ([#233](https://github.com/flex-development/mark-tokenizer/issues/233))
- [[`e731127`](https://github.com/flex-development/mark-tokenizer/commit/e73112735cc405e578220e30d4a580efb07d4a89)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.3 to 4.2.4 ([#143](https://github.com/flex-development/mark-tokenizer/issues/143))
- [[`a55cb76`](https://github.com/flex-development/mark-tokenizer/commit/a55cb76e7b5e60cc7c1d75c9998a9642b0f97c31)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.4 to 4.2.5 ([#145](https://github.com/flex-development/mark-tokenizer/issues/145))
- [[`0495e94`](https://github.com/flex-development/mark-tokenizer/commit/0495e949b2ca30c8f3428b6caaa3e96d4dc92f9a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.5 to 4.3.1 ([#150](https://github.com/flex-development/mark-tokenizer/issues/150))
- [[`fe38ab4`](https://github.com/flex-development/mark-tokenizer/commit/fe38ab46a23ebd7325e5b2716e72338b18b9abd0)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.1 to 4.3.2 ([#165](https://github.com/flex-development/mark-tokenizer/issues/165))
- [[`580ed64`](https://github.com/flex-development/mark-tokenizer/commit/580ed64baa8620d78932b73df9ab9b7bff65e795)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.2 to 4.3.3 ([#176](https://github.com/flex-development/mark-tokenizer/issues/176))
- [[`5bc896d`](https://github.com/flex-development/mark-tokenizer/commit/5bc896dd245a8026b46d483c383b769c298b5a7a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.3 to 4.3.4 ([#179](https://github.com/flex-development/mark-tokenizer/issues/179))
- [[`f516a42`](https://github.com/flex-development/mark-tokenizer/commit/f516a428480a14c417d66d29528986879a4bd297)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.4 to 4.3.5 ([#212](https://github.com/flex-development/mark-tokenizer/issues/212))
- [[`0061c4c`](https://github.com/flex-development/mark-tokenizer/commit/0061c4c42e81f3cd61e63e47b84b8cd6f4e84267)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.5 to 4.4.1 ([#217](https://github.com/flex-development/mark-tokenizer/issues/217))
- [[`78de4dd`](https://github.com/flex-development/mark-tokenizer/commit/78de4dd1060b1f918b20ea65aaefeaa075ed8246)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.1 to 4.4.2 ([#226](https://github.com/flex-development/mark-tokenizer/issues/226))
- [[`8674751`](https://github.com/flex-development/mark-tokenizer/commit/8674751c146c85889d16a7bb6a509c0b44b682aa)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.2 to 4.4.3 ([#229](https://github.com/flex-development/mark-tokenizer/issues/229))
- [[`15c8712`](https://github.com/flex-development/mark-tokenizer/commit/15c87128e3098fa3133892bfb41562455e36efa5)] **deps-dev:** Bump eslint-mdx from 3.3.1 to 3.3.2 ([#155](https://github.com/flex-development/mark-tokenizer/issues/155))
- [[`c9ba783`](https://github.com/flex-development/mark-tokenizer/commit/c9ba783677de5c1b5e4ab19ecc0d03bdeff53478)] **deps-dev:** Bump eslint-mdx from 3.3.2 to 3.4.0 ([#161](https://github.com/flex-development/mark-tokenizer/issues/161))
- [[`84cd45a`](https://github.com/flex-development/mark-tokenizer/commit/84cd45ac0b51fadd8360ba610d938dc8e4f98d26)] **deps-dev:** Bump eslint-mdx from 3.4.0 to 3.4.1 ([#181](https://github.com/flex-development/mark-tokenizer/issues/181))
- [[`548197c`](https://github.com/flex-development/mark-tokenizer/commit/548197c860c1807daf632e05e22efc039a6d38fd)] **deps-dev:** Bump eslint-mdx from 3.4.1 to 3.4.2 ([#208](https://github.com/flex-development/mark-tokenizer/issues/208))
- [[`af49ba2`](https://github.com/flex-development/mark-tokenizer/commit/af49ba22d301efa81156d6f21c68ffa067536909)] **deps-dev:** Bump eslint-mdx from 3.4.2 to 3.6.0 ([#241](https://github.com/flex-development/mark-tokenizer/issues/241))
- [[`290f868`](https://github.com/flex-development/mark-tokenizer/commit/290f868ec5d7707f672b6cef9bf9b1e441c6b6b9)] **deps-dev:** Bump eslint-mdx from 3.6.0 to 3.6.2 ([#261](https://github.com/flex-development/mark-tokenizer/issues/261))
- [[`138d2bb`](https://github.com/flex-development/mark-tokenizer/commit/138d2bb6038da87a5bda8def41e35e6dcb4247bf)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.10 to 50.6.11 ([#184](https://github.com/flex-development/mark-tokenizer/issues/184))
- [[`0c4ff79`](https://github.com/flex-development/mark-tokenizer/commit/0c4ff7933c1f49f3020f3e2c4382a127be55691e)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.11 to 50.6.14 ([#202](https://github.com/flex-development/mark-tokenizer/issues/202))
- [[`db71656`](https://github.com/flex-development/mark-tokenizer/commit/db716566ca20e5628fca5ca18fa89caeaeaf7b5d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.14 to 50.6.16 ([#205](https://github.com/flex-development/mark-tokenizer/issues/205))
- [[`d7324d9`](https://github.com/flex-development/mark-tokenizer/commit/d7324d9a578f423c0ae86f18c641804c3582d83d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.16 to 50.6.17 ([#206](https://github.com/flex-development/mark-tokenizer/issues/206))
- [[`1761760`](https://github.com/flex-development/mark-tokenizer/commit/1761760b16e2d8a551fe2427afd43650abe4b9fc)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.17 to 50.7.1 ([#223](https://github.com/flex-development/mark-tokenizer/issues/223))
- [[`3a55802`](https://github.com/flex-development/mark-tokenizer/commit/3a55802a7be752bba4efb2488a1676b7d699fffe)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.9 to 50.6.10 ([#183](https://github.com/flex-development/mark-tokenizer/issues/183))
- [[`7a9ac91`](https://github.com/flex-development/mark-tokenizer/commit/7a9ac91fbad962342fe15674f282cd7db4227c2b)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.7.1 to 50.8.0 ([#232](https://github.com/flex-development/mark-tokenizer/issues/232))
- [[`ed953a7`](https://github.com/flex-development/mark-tokenizer/commit/ed953a7c703a35b81a3a47c037c91f4c06530b22)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.8.0 to 51.0.1 ([#234](https://github.com/flex-development/mark-tokenizer/issues/234))
- [[`f0d1ce0`](https://github.com/flex-development/mark-tokenizer/commit/f0d1ce093359a375fa50feb1b9de918e2df607cb)] **deps-dev:** Bump eslint-plugin-jsdoc from 51.0.1 to 54.1.0 ([#260](https://github.com/flex-development/mark-tokenizer/issues/260))
- [[`cd62b99`](https://github.com/flex-development/mark-tokenizer/commit/cd62b992f4d36e97c5740cccf453ad46366098de)] **deps-dev:** Bump eslint-plugin-jsonc from 2.20.0 to 2.20.1 ([#215](https://github.com/flex-development/mark-tokenizer/issues/215))
- [[`d34646c`](https://github.com/flex-development/mark-tokenizer/commit/d34646c94af479f23e2ba0fcfd4ec22f77ebf951)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.1 to 3.3.2 ([#156](https://github.com/flex-development/mark-tokenizer/issues/156))
- [[`9ffea73`](https://github.com/flex-development/mark-tokenizer/commit/9ffea730861beb956b851330c8d2660a6ea791f1)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.2 to 3.4.0 ([#162](https://github.com/flex-development/mark-tokenizer/issues/162))
- [[`fceed53`](https://github.com/flex-development/mark-tokenizer/commit/fceed5301430d54a057ab4ef0e9a13fe4375515d)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.0 to 3.4.1 ([#182](https://github.com/flex-development/mark-tokenizer/issues/182))
- [[`e23376e`](https://github.com/flex-development/mark-tokenizer/commit/e23376ed47bd7f141314c35401365085b6df65c9)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.1 to 3.4.2 ([#207](https://github.com/flex-development/mark-tokenizer/issues/207))
- [[`ad5e31b`](https://github.com/flex-development/mark-tokenizer/commit/ad5e31bea55c0d129dc143e6bf4d5282206036f5)] **deps-dev:** Bump eslint-plugin-unicorn from 58.0.0 to 59.0.0 ([#186](https://github.com/flex-development/mark-tokenizer/issues/186))
- [[`b6f0087`](https://github.com/flex-development/mark-tokenizer/commit/b6f0087a23a085f312bfa49dc5ad6f2c6be4ac3d)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.0 to 59.0.1 ([#195](https://github.com/flex-development/mark-tokenizer/issues/195))
- [[`d5d033d`](https://github.com/flex-development/mark-tokenizer/commit/d5d033d7cdfae08220a33f51f397b5b31ada1b7b)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.1 to 60.0.0 ([#255](https://github.com/flex-development/mark-tokenizer/issues/255))
- [[`e94fa1b`](https://github.com/flex-development/mark-tokenizer/commit/e94fa1be62ef04b13c127a3132fe45e99ccbe57d)] **deps-dev:** Bump eslint-plugin-yml from 1.17.0 to 1.18.0 ([#180](https://github.com/flex-development/mark-tokenizer/issues/180))
- [[`9a86d12`](https://github.com/flex-development/mark-tokenizer/commit/9a86d1216b80e27c986946b2d18d2d19db1006c2)] **deps-dev:** Bump globals from 16.0.0 to 16.1.0 ([#196](https://github.com/flex-development/mark-tokenizer/issues/196))
- [[`1ca9923`](https://github.com/flex-development/mark-tokenizer/commit/1ca99234dbab61d5e15a8e7d7d0ddffdc4200e85)] **deps-dev:** Bump globals from 16.1.0 to 16.2.0 ([#216](https://github.com/flex-development/mark-tokenizer/issues/216))
- [[`96e807e`](https://github.com/flex-development/mark-tokenizer/commit/96e807e1b278a321cd1a39e3ba8e431af109f0a4)] **deps-dev:** Bump globals from 16.2.0 to 16.3.0 ([#247](https://github.com/flex-development/mark-tokenizer/issues/247))
- [[`0c13957`](https://github.com/flex-development/mark-tokenizer/commit/0c1395735a194a0493f808957909bbc218d0ae1d)] **deps-dev:** Bump remark-lint-no-unused-definitions from 4.0.1 to 4.0.2 in the remark group ([#167](https://github.com/flex-development/mark-tokenizer/issues/167))
- [[`8010d52`](https://github.com/flex-development/mark-tokenizer/commit/8010d5260281ff5c96e8de27633daa8e8c2427ea)] **deps-dev:** Bump sh-syntax from 0.4.2 to 0.5.1 ([#158](https://github.com/flex-development/mark-tokenizer/issues/158))
- [[`2307a35`](https://github.com/flex-development/mark-tokenizer/commit/2307a352ecb5a17f1db8d331ab63945a594add4b)] **deps-dev:** Bump sh-syntax from 0.5.1 to 0.5.6 ([#166](https://github.com/flex-development/mark-tokenizer/issues/166))
- [[`009e757`](https://github.com/flex-development/mark-tokenizer/commit/009e75775839bda794ccc2322be2859c46ca88f4)] **deps-dev:** Bump sh-syntax from 0.5.6 to 0.5.7 ([#175](https://github.com/flex-development/mark-tokenizer/issues/175))
- [[`c5f421e`](https://github.com/flex-development/mark-tokenizer/commit/c5f421ea17e6a8dd7f373432c27ba68248d914bd)] **deps-dev:** Bump sh-syntax from 0.5.7 to 0.5.8 ([#213](https://github.com/flex-development/mark-tokenizer/issues/213))
- [[`720b319`](https://github.com/flex-development/mark-tokenizer/commit/720b31943b62365296e91fe937aa03b6b9f9cb66)] **deps-dev:** Bump the commitlint group with 2 updates ([#197](https://github.com/flex-development/mark-tokenizer/issues/197))
- [[`cb8a6de`](https://github.com/flex-development/mark-tokenizer/commit/cb8a6de9ae1ff12f8e6a1943692afb02964f13af)] **deps-dev:** Bump the eslint group with 2 updates ([#160](https://github.com/flex-development/mark-tokenizer/issues/160))
- [[`71ed8ae`](https://github.com/flex-development/mark-tokenizer/commit/71ed8aefc99b1c7a17864cb8b50d1d6ce287f3a7)] **deps-dev:** Bump the eslint group with 2 updates ([#173](https://github.com/flex-development/mark-tokenizer/issues/173))
- [[`ceec22c`](https://github.com/flex-development/mark-tokenizer/commit/ceec22c6efebafd1653c7ffc2f9ec92ec35d7c55)] **deps-dev:** Bump the eslint group with 2 updates ([#177](https://github.com/flex-development/mark-tokenizer/issues/177))
- [[`883e221`](https://github.com/flex-development/mark-tokenizer/commit/883e221f4e2b8417dd61dbe5356df2b9c9e3e208)] **deps-dev:** Bump the eslint group with 2 updates ([#191](https://github.com/flex-development/mark-tokenizer/issues/191))
- [[`1f4aa6c`](https://github.com/flex-development/mark-tokenizer/commit/1f4aa6c2d6742182252addc48ce9ba73ace385cd)] **deps-dev:** Bump the eslint group with 2 updates ([#210](https://github.com/flex-development/mark-tokenizer/issues/210))
- [[`26648b7`](https://github.com/flex-development/mark-tokenizer/commit/26648b715d92c46f6295809b165ce10e64bffaa5)] **deps-dev:** Bump the eslint group with 2 updates ([#224](https://github.com/flex-development/mark-tokenizer/issues/224))
- [[`00c6935`](https://github.com/flex-development/mark-tokenizer/commit/00c69359cff08d28769527b845b8b01a06acaedd)] **deps-dev:** Bump the eslint group with 2 updates ([#236](https://github.com/flex-development/mark-tokenizer/issues/236))
- [[`c6cf3ef`](https://github.com/flex-development/mark-tokenizer/commit/c6cf3ef4b762dae74e9edc85640550b048957da9)] **deps-dev:** Bump the eslint group with 2 updates ([#243](https://github.com/flex-development/mark-tokenizer/issues/243))
- [[`e03bd16`](https://github.com/flex-development/mark-tokenizer/commit/e03bd16ab6e9c5a770f76e746752937527c2f347)] **deps-dev:** Bump the remark group with 2 updates ([#164](https://github.com/flex-development/mark-tokenizer/issues/164))
- [[`9e164f5`](https://github.com/flex-development/mark-tokenizer/commit/9e164f5b4f3c7f9bb7d9ae86193e04fbc7425a88)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#153](https://github.com/flex-development/mark-tokenizer/issues/153))
- [[`c9853b5`](https://github.com/flex-development/mark-tokenizer/commit/c9853b5515f5b982c1cd2ce4bb028a4872dad646)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#163](https://github.com/flex-development/mark-tokenizer/issues/163))
- [[`553f03b`](https://github.com/flex-development/mark-tokenizer/commit/553f03bf53642af5c73ae7c69dcb765a606b3aca)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#171](https://github.com/flex-development/mark-tokenizer/issues/171))
- [[`09cdd67`](https://github.com/flex-development/mark-tokenizer/commit/09cdd671db2c1ebd6b6960a892bf7763e5f8a25c)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#178](https://github.com/flex-development/mark-tokenizer/issues/178))
- [[`8aaafff`](https://github.com/flex-development/mark-tokenizer/commit/8aaafffaab6d69019df5b313edb365224237120f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#185](https://github.com/flex-development/mark-tokenizer/issues/185))
- [[`cafac87`](https://github.com/flex-development/mark-tokenizer/commit/cafac87c039ac14394d874526e4b439a0f9e707b)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#194](https://github.com/flex-development/mark-tokenizer/issues/194))
- [[`a33e327`](https://github.com/flex-development/mark-tokenizer/commit/a33e3271972b8b85d706579239ee5948032577e1)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#203](https://github.com/flex-development/mark-tokenizer/issues/203))
- [[`2ab54e9`](https://github.com/flex-development/mark-tokenizer/commit/2ab54e97f528583454e7b9ecb744776fecafac17)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#220](https://github.com/flex-development/mark-tokenizer/issues/220))
- [[`c59d771`](https://github.com/flex-development/mark-tokenizer/commit/c59d771df03edb7f5bc9d8b94d52df00eddfb3a2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#227](https://github.com/flex-development/mark-tokenizer/issues/227))
- [[`a34ce83`](https://github.com/flex-development/mark-tokenizer/commit/a34ce83665d1cfde0cb031eddf689577affd2477)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#230](https://github.com/flex-development/mark-tokenizer/issues/230))
- [[`5c51113`](https://github.com/flex-development/mark-tokenizer/commit/5c51113da911a6620ecdd1b2319b6ce6cd347931)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#256](https://github.com/flex-development/mark-tokenizer/issues/256))
- [[`d2172ba`](https://github.com/flex-development/mark-tokenizer/commit/d2172ba8c60936b5b8969d47c5c79c553105f2b4)] **deps-dev:** Bump typescript from 5.8.2 to 5.8.3 ([#159](https://github.com/flex-development/mark-tokenizer/issues/159))
- [[`1da9863`](https://github.com/flex-development/mark-tokenizer/commit/1da98633ceac4df88dc6ca3108dc6862dc65305b)] **deps:** Bump debug from 4.4.0 to 4.4.1 ([#204](https://github.com/flex-development/mark-tokenizer/issues/204))
- [[`4b919d4`](https://github.com/flex-development/mark-tokenizer/commit/4b919d430b3d7a0f226e815e4c132a644480e3b7)] **deps:** bump js-yaml from 4.1.0 to 4.1.1 ([#281](https://github.com/flex-development/mark-tokenizer/issues/281))
- [[`25d4b1a`](https://github.com/flex-development/mark-tokenizer/commit/25d4b1a3ca10efb2c1cfab39e47bb198672bd415)] **deps:** bump lodash from 4.17.21 to 4.17.23 ([#300](https://github.com/flex-development/mark-tokenizer/issues/300))
- [[`3e518e5`](https://github.com/flex-development/mark-tokenizer/commit/3e518e5ae43e24b27a9c216ae54721263a2593d0)] **deps:** bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#286](https://github.com/flex-development/mark-tokenizer/issues/286))
- [[`096f93a`](https://github.com/flex-development/mark-tokenizer/commit/096f93a6f6986f2b8febcbb95f3a1d3715f1bcd0)] **deps:** bump rollup from 4.35.0 to 4.59.0 ([#305](https://github.com/flex-development/mark-tokenizer/issues/305))
- [[`1b6a2b8`](https://github.com/flex-development/mark-tokenizer/commit/1b6a2b8617cbeb50913d002c55e1edb2cf8ce803)] **deps:** bump validator from 13.11.0 to 13.15.20 ([#278](https://github.com/flex-development/mark-tokenizer/issues/278))
- [[`5e7a832`](https://github.com/flex-development/mark-tokenizer/commit/5e7a8327af456322041d38ac66545048f3b2759f)] **deps:** bump validator from 13.15.20 to 13.15.23 ([#287](https://github.com/flex-development/mark-tokenizer/issues/287))
- [[`afeb905`](https://github.com/flex-development/mark-tokenizer/commit/afeb90584ed9bf7b7699da5b89ecef5c37d6745d)] **deps:** Bump vite from 6.2.3 to 6.2.4 ([#152](https://github.com/flex-development/mark-tokenizer/issues/152))
- [[`e67e6dc`](https://github.com/flex-development/mark-tokenizer/commit/e67e6dc5d15afb3fc1b12fd76f7beff5f517017f)] **deps:** Bump vite from 6.2.4 to 6.2.5 ([#157](https://github.com/flex-development/mark-tokenizer/issues/157))
- [[`71bf1ab`](https://github.com/flex-development/mark-tokenizer/commit/71bf1ab8e6ffbe3e9c425b82d3a2781fb6ef85d6)] **deps:** Bump vite from 6.2.5 to 6.2.6 ([#168](https://github.com/flex-development/mark-tokenizer/issues/168))

### :robot: Continuous Integration

- [[`ce240cb`](https://github.com/flex-development/mark-tokenizer/commit/ce240cbc0d2014b37087ed7efb79a7a5e2cb0d4a)] **deps:** bump actions/add-to-project from 1.0.2 to 2.0.0 ([#327](https://github.com/flex-development/mark-tokenizer/issues/327))
- [[`4a5ee0e`](https://github.com/flex-development/mark-tokenizer/commit/4a5ee0e52b917d06bf2d5fefb960c15fb806b71c)] **deps:** Bump actions/cache from 4.2.3 to 4.2.4 ([#250](https://github.com/flex-development/mark-tokenizer/issues/250))
- [[`abda7de`](https://github.com/flex-development/mark-tokenizer/commit/abda7de82bc12a0dc4cc84f76e73e355ab8e229e)] **deps:** bump actions/cache from 4.2.4 to 4.3.0 ([#274](https://github.com/flex-development/mark-tokenizer/issues/274))
- [[`8fff496`](https://github.com/flex-development/mark-tokenizer/commit/8fff496bd5a365217616e3ef31524aaa38e0bf71)] **deps:** bump actions/cache from 4.3.0 to 5.0.0 ([#294](https://github.com/flex-development/mark-tokenizer/issues/294))
- [[`d63f790`](https://github.com/flex-development/mark-tokenizer/commit/d63f7901549db3938a033d2c47a5dde147675248)] **deps:** bump actions/cache from 5.0.0 to 5.0.1 ([#296](https://github.com/flex-development/mark-tokenizer/issues/296))
- [[`a5cb73b`](https://github.com/flex-development/mark-tokenizer/commit/a5cb73b5a211a01f6ed5916dca74ffe5d0b8d883)] **deps:** bump actions/cache from 5.0.1 to 5.0.2 ([#299](https://github.com/flex-development/mark-tokenizer/issues/299))
- [[`70db59e`](https://github.com/flex-development/mark-tokenizer/commit/70db59e9f7e8ce0dfc893a4be5a529bd8d775da3)] **deps:** bump actions/cache from 5.0.2 to 5.0.3 ([#303](https://github.com/flex-development/mark-tokenizer/issues/303))
- [[`d10e99f`](https://github.com/flex-development/mark-tokenizer/commit/d10e99f4b457253e367c5e17940a3b15aead3586)] **deps:** bump actions/cache from 5.0.3 to 5.0.4 ([#310](https://github.com/flex-development/mark-tokenizer/issues/310))
- [[`193eb61`](https://github.com/flex-development/mark-tokenizer/commit/193eb615f88d0b3f7daf335e3ae555804b39d67d)] **deps:** bump actions/cache from 5.0.4 to 5.0.5 ([#322](https://github.com/flex-development/mark-tokenizer/issues/322))
- [[`959f5b1`](https://github.com/flex-development/mark-tokenizer/commit/959f5b1ce67c8c8b3cf07015e84445fb5aef4b32)] **deps:** Bump actions/checkout from 4.2.2 to 5.0.0 ([#253](https://github.com/flex-development/mark-tokenizer/issues/253))
- [[`a56503b`](https://github.com/flex-development/mark-tokenizer/commit/a56503bd54ea806c9710613c8e9f314790bc6a74)] **deps:** bump actions/checkout from 5.0.0 to 5.0.1 ([#282](https://github.com/flex-development/mark-tokenizer/issues/282))
- [[`0639cb5`](https://github.com/flex-development/mark-tokenizer/commit/0639cb5a8ba7032c9bd0dd053b4d5bf8793244ae)] **deps:** bump actions/checkout from 5.0.1 to 6.0.0 ([#284](https://github.com/flex-development/mark-tokenizer/issues/284))
- [[`6679a2a`](https://github.com/flex-development/mark-tokenizer/commit/6679a2a2a91b1e3d93aca2324545fd62f2302e48)] **deps:** bump actions/checkout from 6.0.0 to 6.0.1 ([#289](https://github.com/flex-development/mark-tokenizer/issues/289))
- [[`c33b2d4`](https://github.com/flex-development/mark-tokenizer/commit/c33b2d4b29c32ecffb2faae63fefd739404048e7)] **deps:** bump actions/checkout from 6.0.1 to 6.0.2 ([#301](https://github.com/flex-development/mark-tokenizer/issues/301))
- [[`7415a13`](https://github.com/flex-development/mark-tokenizer/commit/7415a13ba1d202f775ec291fae782921afaae115)] **deps:** Bump actions/create-github-app-token from 1.11.7 to 1.12.0 ([#146](https://github.com/flex-development/mark-tokenizer/issues/146))
- [[`1ac4292`](https://github.com/flex-development/mark-tokenizer/commit/1ac429297220b1bb1c1c15abacc86ec71c1fa2fd)] **deps:** Bump actions/create-github-app-token from 1.12.0 to 2.0.2 ([#154](https://github.com/flex-development/mark-tokenizer/issues/154))
- [[`e7c1fe8`](https://github.com/flex-development/mark-tokenizer/commit/e7c1fe856abeb6bfe67dcebb0c8f70798e763627)] **deps:** Bump actions/create-github-app-token from 2.0.2 to 2.0.3 ([#190](https://github.com/flex-development/mark-tokenizer/issues/190))
- [[`02d8522`](https://github.com/flex-development/mark-tokenizer/commit/02d8522beb8b9683fc7af996fb6380145fa82e70)] **deps:** Bump actions/create-github-app-token from 2.0.3 to 2.0.6 ([#192](https://github.com/flex-development/mark-tokenizer/issues/192))
- [[`4427d16`](https://github.com/flex-development/mark-tokenizer/commit/4427d162468d0834f5a1828ca31b065bcbfb1c4d)] **deps:** Bump actions/create-github-app-token from 2.0.6 to 2.1.1 ([#254](https://github.com/flex-development/mark-tokenizer/issues/254))
- [[`2f974dc`](https://github.com/flex-development/mark-tokenizer/commit/2f974dc3f471fff1dda1c17f25d14a0a12b4b84a)] **deps:** bump actions/create-github-app-token from 2.1.1 to 2.1.4 ([#271](https://github.com/flex-development/mark-tokenizer/issues/271))
- [[`533f2bb`](https://github.com/flex-development/mark-tokenizer/commit/533f2bbd9fd2a1301e3af9a07fbb1d70a63f0d99)] **deps:** bump actions/create-github-app-token from 2.1.4 to 2.2.0 ([#285](https://github.com/flex-development/mark-tokenizer/issues/285))
- [[`a5a5f51`](https://github.com/flex-development/mark-tokenizer/commit/a5a5f5178175f3f58fac94371d118dc99d933a11)] **deps:** bump actions/create-github-app-token from 2.2.0 to 2.2.1 ([#291](https://github.com/flex-development/mark-tokenizer/issues/291))
- [[`18383ac`](https://github.com/flex-development/mark-tokenizer/commit/18383ac6e0e34dda9372d10a428040fc3943a422)] **deps:** bump actions/create-github-app-token from 2.2.1 to 3.0.0 ([#309](https://github.com/flex-development/mark-tokenizer/issues/309))
- [[`25678d5`](https://github.com/flex-development/mark-tokenizer/commit/25678d5d9be262b6175462bae6cc71dc3b5502fa)] **deps:** bump actions/create-github-app-token from 3.0.0 to 3.1.1 ([#320](https://github.com/flex-development/mark-tokenizer/issues/320))
- [[`70e4f9b`](https://github.com/flex-development/mark-tokenizer/commit/70e4f9bf13116273ba59a8ea82ebd943139ccb89)] **deps:** bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#328](https://github.com/flex-development/mark-tokenizer/issues/328))
- [[`7fae9c7`](https://github.com/flex-development/mark-tokenizer/commit/7fae9c72932864b2e697c9b1edc3bfdc7ef3e85e)] **deps:** bump actions/github-script from 7.0.1 to 8.0.0 ([#267](https://github.com/flex-development/mark-tokenizer/issues/267))
- [[`2d37fff`](https://github.com/flex-development/mark-tokenizer/commit/2d37fff617e55373b500c6c1f5fc35e0c9b44090)] **deps:** bump actions/github-script from 8.0.0 to 9.0.0 ([#319](https://github.com/flex-development/mark-tokenizer/issues/319))
- [[`2091fbe`](https://github.com/flex-development/mark-tokenizer/commit/2091fbe462cbdd95c14b31f84d90875b9e098e1b)] **deps:** Bump actions/setup-node from 4.3.0 to 4.4.0 ([#169](https://github.com/flex-development/mark-tokenizer/issues/169))
- [[`36b2dfc`](https://github.com/flex-development/mark-tokenizer/commit/36b2dfcae1bfd844b68d8e88449b40482ba18c6d)] **deps:** bump actions/setup-node from 4.4.0 to 6.0.0 ([#275](https://github.com/flex-development/mark-tokenizer/issues/275))
- [[`8bb0c06`](https://github.com/flex-development/mark-tokenizer/commit/8bb0c06bb4fc18bde36ba46d86832853e640c047)] **deps:** bump actions/setup-node from 6.0.0 to 6.1.0 ([#288](https://github.com/flex-development/mark-tokenizer/issues/288))
- [[`3e7091f`](https://github.com/flex-development/mark-tokenizer/commit/3e7091fcad07ee5be58279341ea4fe8dd6b65b1b)] **deps:** bump actions/setup-node from 6.1.0 to 6.2.0 ([#298](https://github.com/flex-development/mark-tokenizer/issues/298))
- [[`e095724`](https://github.com/flex-development/mark-tokenizer/commit/e095724f20da04caa27db29a01ea0cb8cc58ae00)] **deps:** bump actions/setup-node from 6.2.0 to 6.3.0 ([#308](https://github.com/flex-development/mark-tokenizer/issues/308))
- [[`2811ac7`](https://github.com/flex-development/mark-tokenizer/commit/2811ac797f053625d7b92f4dafb94a289560bd8a)] **deps:** bump actions/setup-node from 6.3.0 to 6.4.0 ([#323](https://github.com/flex-development/mark-tokenizer/issues/323))
- [[`abd1225`](https://github.com/flex-development/mark-tokenizer/commit/abd12258613740569f805105e19f8ac2b0f9aa3d)] **deps:** bump actions/upload-artifact from 4.6.2 to 5.0.0 ([#277](https://github.com/flex-development/mark-tokenizer/issues/277))
- [[`707f8ea`](https://github.com/flex-development/mark-tokenizer/commit/707f8ea261528dde89bf465805fc61edd69db15f)] **deps:** bump actions/upload-artifact from 5.0.0 to 6.0.0 ([#295](https://github.com/flex-development/mark-tokenizer/issues/295))
- [[`7b18066`](https://github.com/flex-development/mark-tokenizer/commit/7b180664c035844a52a85187df0100a25aa686b4)] **deps:** bump actions/upload-artifact from 6.0.0 to 7.0.0 ([#306](https://github.com/flex-development/mark-tokenizer/issues/306))
- [[`0f6ce53`](https://github.com/flex-development/mark-tokenizer/commit/0f6ce5331f885c6cd8925a15b231eb8cb8cb8fd1)] **deps:** bump actions/upload-artifact from 7.0.0 to 7.0.1 ([#321](https://github.com/flex-development/mark-tokenizer/issues/321))
- [[`6bee6fd`](https://github.com/flex-development/mark-tokenizer/commit/6bee6fd0b7428821cbfd70a6504e0e89d3b102d6)] **deps:** bump andstor/file-existence-action from 3.0.0 to 3.1.0 ([#316](https://github.com/flex-development/mark-tokenizer/issues/316))
- [[`a7b6e4d`](https://github.com/flex-development/mark-tokenizer/commit/a7b6e4d73b095b69f42704d99efb3d82e9a1f0ce)] **deps:** Bump codecov/codecov-action from 5.4.0 to 5.4.2 ([#170](https://github.com/flex-development/mark-tokenizer/issues/170))
- [[`65351f0`](https://github.com/flex-development/mark-tokenizer/commit/65351f0226b1c4db896ec4cbf69d2d6ee3346f8a)] **deps:** Bump codecov/codecov-action from 5.4.2 to 5.4.3 ([#209](https://github.com/flex-development/mark-tokenizer/issues/209))
- [[`e25f9d1`](https://github.com/flex-development/mark-tokenizer/commit/e25f9d1308f7b9f5ccf907d3f790b52f270771cb)] **deps:** Bump codecov/codecov-action from 5.4.3 to 5.5.0 ([#264](https://github.com/flex-development/mark-tokenizer/issues/264))
- [[`a7496fd`](https://github.com/flex-development/mark-tokenizer/commit/a7496fd4b669351b176508f56922fd0bbd3947d2)] **deps:** bump codecov/codecov-action from 5.5.0 to 5.5.1 ([#268](https://github.com/flex-development/mark-tokenizer/issues/268))
- [[`512a4c1`](https://github.com/flex-development/mark-tokenizer/commit/512a4c1c59c4fffa096c2a9c2936b344b121c3c4)] **deps:** bump codecov/codecov-action from 5.5.1 to 5.5.2 ([#292](https://github.com/flex-development/mark-tokenizer/issues/292))
- [[`920c467`](https://github.com/flex-development/mark-tokenizer/commit/920c4676881fc6067d928baa935ba34a04e9bd5b)] **deps:** bump codecov/codecov-action from 5.5.2 to 5.5.3 ([#311](https://github.com/flex-development/mark-tokenizer/issues/311))
- [[`f68c7ea`](https://github.com/flex-development/mark-tokenizer/commit/f68c7ea0be1e73a3db14b557e1528eb006e56b0b)] **deps:** bump codecov/codecov-action from 5.5.3 to 6.0.0 ([#314](https://github.com/flex-development/mark-tokenizer/issues/314))
- [[`eda9f14`](https://github.com/flex-development/mark-tokenizer/commit/eda9f1400dbd58f4873e39676d8241ab88dfd973)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.2.0 to 6.3.0 ([#148](https://github.com/flex-development/mark-tokenizer/issues/148))
- [[`626c06e`](https://github.com/flex-development/mark-tokenizer/commit/626c06e3146ae244329e48ee1b86aac46b8dc127)] **deps:** bump crazy-max/ghaction-import-gpg from 6.3.0 to 7.0.0 ([#307](https://github.com/flex-development/mark-tokenizer/issues/307))
- [[`a13a202`](https://github.com/flex-development/mark-tokenizer/commit/a13a202b63b850acd5d3aeaec282a4d95d0af22a)] **deps:** Bump GitGuardian/ggshield-action from 1.37.0 to 1.38.0 ([#147](https://github.com/flex-development/mark-tokenizer/issues/147))
- [[`41280ad`](https://github.com/flex-development/mark-tokenizer/commit/41280adb82602d0943fa313a28bbafc988239c38)] **deps:** Bump GitGuardian/ggshield-action from 1.38.0 to 1.39.0 ([#188](https://github.com/flex-development/mark-tokenizer/issues/188))
- [[`950d496`](https://github.com/flex-development/mark-tokenizer/commit/950d496fd29e8489c6e6559b16cbd7e7879bee99)] **deps:** Bump GitGuardian/ggshield-action from 1.39.0 to 1.41.0 ([#240](https://github.com/flex-development/mark-tokenizer/issues/240))
- [[`62e264a`](https://github.com/flex-development/mark-tokenizer/commit/62e264a2e924d954bd681aa91a3b2accdbe56227)] **deps:** Bump GitGuardian/ggshield-action from 1.41.0 to 1.42.0 ([#249](https://github.com/flex-development/mark-tokenizer/issues/249))
- [[`f4bf9f8`](https://github.com/flex-development/mark-tokenizer/commit/f4bf9f8b0f69e5db51d17a7d94c8fa9d9e6b0c68)] **deps:** bump GitGuardian/ggshield-action from 1.42.0 to 1.43.0 ([#265](https://github.com/flex-development/mark-tokenizer/issues/265))
- [[`3889d58`](https://github.com/flex-development/mark-tokenizer/commit/3889d5860811675692d9ba1e807ab8dda6a9cc61)] **deps:** bump GitGuardian/ggshield-action from 1.43.0 to 1.44.0 ([#279](https://github.com/flex-development/mark-tokenizer/issues/279))
- [[`db76cd0`](https://github.com/flex-development/mark-tokenizer/commit/db76cd03c4621ab7f576b1d0fec18fba69f34d3a)] **deps:** bump GitGuardian/ggshield-action from 1.44.0 to 1.45.0 ([#283](https://github.com/flex-development/mark-tokenizer/issues/283))
- [[`68cff29`](https://github.com/flex-development/mark-tokenizer/commit/68cff295bc65ba9042ef5ef8f6aafba0f892427b)] **deps:** bump GitGuardian/ggshield-action from 1.45.0 to 1.46.0 ([#297](https://github.com/flex-development/mark-tokenizer/issues/297))
- [[`8bae128`](https://github.com/flex-development/mark-tokenizer/commit/8bae128582d8f165a64364500628e7e29e2f6e2f)] **deps:** bump GitGuardian/ggshield-action from 1.46.0 to 1.47.0 ([#302](https://github.com/flex-development/mark-tokenizer/issues/302))
- [[`308dba3`](https://github.com/flex-development/mark-tokenizer/commit/308dba3e4f36a389c365e81d1c35c1f4814fbc7e)] **deps:** bump GitGuardian/ggshield-action from 1.47.0 to 1.48.0 ([#304](https://github.com/flex-development/mark-tokenizer/issues/304))
- [[`664c6ef`](https://github.com/flex-development/mark-tokenizer/commit/664c6ef9658a150ce7e94341fcfedb555c4948ce)] **deps:** bump GitGuardian/ggshield-action from 1.48.0 to 1.49.0 ([#315](https://github.com/flex-development/mark-tokenizer/issues/315))
- [[`85063ce`](https://github.com/flex-development/mark-tokenizer/commit/85063cef550420b3f46d0d698d1020c9d6eb5afd)] **deps:** bump GitGuardian/ggshield-action from 1.49.0 to 1.50.0 ([#324](https://github.com/flex-development/mark-tokenizer/issues/324))
- [[`9b5411b`](https://github.com/flex-development/mark-tokenizer/commit/9b5411b691f92a50e06bbf78bc5fbff4910baa89)] **deps:** bump GitGuardian/ggshield-action from 1.50.0 to 1.50.3 ([#326](https://github.com/flex-development/mark-tokenizer/issues/326))
- [[`90b960f`](https://github.com/flex-development/mark-tokenizer/commit/90b960f5cb1e361ed29f9220b51e19d7e077da8e)] **deps:** bump kaisugi/action-regex-match from 1.0.1 to 1.0.2 ([#290](https://github.com/flex-development/mark-tokenizer/issues/290))
- [[`86dae7e`](https://github.com/flex-development/mark-tokenizer/commit/86dae7e7af478af05885a86688c4d82861ec8c52)] **deps:** bump octokit/graphql-action from 2.3.2 to 3.0.0 ([#280](https://github.com/flex-development/mark-tokenizer/issues/280))
- [[`ef29917`](https://github.com/flex-development/mark-tokenizer/commit/ef299172e33da8dc0c794e488b30163349edd527)] **deps:** bump octokit/graphql-action from 3.0.0 to 3.0.2 ([#293](https://github.com/flex-development/mark-tokenizer/issues/293))

### :house_with_garden: Housekeeping

- [[`af7d16c`](https://github.com/flex-development/mark-tokenizer/commit/af7d16c4f99e58fda055bb29916f8746df581df3)] remove `.npmrc`

## [1.0.0-alpha.2](https://github.com/flex-development/mark-tokenizer/compare/1.0.0-alpha.1...1.0.0-alpha.2) (2026-05-14)

### :package: Build

- [[`adc0540`](https://github.com/flex-development/mark-tokenizer/commit/adc0540bb94b65e6b23bd843551d71878199e737)] bundle
- [[`6357cb1`](https://github.com/flex-development/mark-tokenizer/commit/6357cb15a3bbcbfaac737a6076900ab32a068cf0)] **deps-dev:** Bump @arethetypeswrong/cli from 0.17.4 to 0.18.0 ([#199](https://github.com/flex-development/mark-tokenizer/issues/199))
- [[`e6c7338`](https://github.com/flex-development/mark-tokenizer/commit/e6c733827977c1037ed7d4fa32ea6613cd1de0bc)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.0 to 0.18.1 ([#201](https://github.com/flex-development/mark-tokenizer/issues/201))
- [[`e3f97bb`](https://github.com/flex-development/mark-tokenizer/commit/e3f97bb270ad159c2bd07642bdaf4fcdc9d3f414)] **deps-dev:** Bump @arethetypeswrong/cli from 0.18.1 to 0.18.2 ([#231](https://github.com/flex-development/mark-tokenizer/issues/231))
- [[`be1b223`](https://github.com/flex-development/mark-tokenizer/commit/be1b2232b431f0b2028d3c91222efa5cd56cd9fb)] **deps-dev:** Bump @flex-development/colors from 1.0.1 to 1.0.2 in the flex-development group ([#221](https://github.com/flex-development/mark-tokenizer/issues/221))
- [[`9d57038`](https://github.com/flex-development/mark-tokenizer/commit/9d570384f3a0183d42ae547ad3158299b36ecde9)] **deps-dev:** Bump @flex-development/pathe from 4.0.1 to 4.0.2 in the flex-development group ([#222](https://github.com/flex-development/mark-tokenizer/issues/222))
- [[`542d4ed`](https://github.com/flex-development/mark-tokenizer/commit/542d4edfc8427ae4eeea8bdc77369ac1580bda99)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.2.0 to 4.4.0 ([#218](https://github.com/flex-development/mark-tokenizer/issues/218))
- [[`3d50b0a`](https://github.com/flex-development/mark-tokenizer/commit/3d50b0a1fa1ee117ed84a42ac1f878e9b83bfaec)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.0 to 4.4.1 ([#228](https://github.com/flex-development/mark-tokenizer/issues/228))
- [[`68b77d5`](https://github.com/flex-development/mark-tokenizer/commit/68b77d5266b731df828a8ae727695989ca4246f5)] **deps-dev:** Bump @stylistic/eslint-plugin from 4.4.1 to 5.2.3 ([#259](https://github.com/flex-development/mark-tokenizer/issues/259))
- [[`c549a3c`](https://github.com/flex-development/mark-tokenizer/commit/c549a3cf27d6723b30b99c4745d10bd034883e60)] **deps-dev:** Bump chai from 5.2.0 to 5.2.1 ([#258](https://github.com/flex-development/mark-tokenizer/issues/258))
- [[`442ba86`](https://github.com/flex-development/mark-tokenizer/commit/442ba86efc0e6b0dd15962d53ea42f9497210e23)] **deps-dev:** Bump cspell from 8.17.5 to 8.18.0 ([#144](https://github.com/flex-development/mark-tokenizer/issues/144))
- [[`48e6ba0`](https://github.com/flex-development/mark-tokenizer/commit/48e6ba0ed6e1b8ecd36062abfb86690c53e0c352)] **deps-dev:** Bump cspell from 8.18.0 to 8.18.1 ([#151](https://github.com/flex-development/mark-tokenizer/issues/151))
- [[`c17c2b2`](https://github.com/flex-development/mark-tokenizer/commit/c17c2b219ff1539fad293863bc5848671ee7fea4)] **deps-dev:** Bump cspell from 8.18.1 to 8.19.0 ([#172](https://github.com/flex-development/mark-tokenizer/issues/172))
- [[`beec3ee`](https://github.com/flex-development/mark-tokenizer/commit/beec3eee20866f1087cf68378197544814fbc005)] **deps-dev:** Bump cspell from 8.19.0 to 8.19.2 ([#174](https://github.com/flex-development/mark-tokenizer/issues/174))
- [[`dde7712`](https://github.com/flex-development/mark-tokenizer/commit/dde7712a753e71517ccc5b6fe33d1a608cc4ed54)] **deps-dev:** Bump cspell from 8.19.2 to 8.19.3 ([#187](https://github.com/flex-development/mark-tokenizer/issues/187))
- [[`576c843`](https://github.com/flex-development/mark-tokenizer/commit/576c843fcf3db6d012e84fd788e9fe4b19da4ab9)] **deps-dev:** Bump cspell from 8.19.3 to 9.0.0 ([#193](https://github.com/flex-development/mark-tokenizer/issues/193))
- [[`b9c3cc9`](https://github.com/flex-development/mark-tokenizer/commit/b9c3cc939878321682e7bee474f5878fbe57c5f8)] **deps-dev:** Bump cspell from 9.0.0 to 9.0.1 ([#198](https://github.com/flex-development/mark-tokenizer/issues/198))
- [[`f39dbe8`](https://github.com/flex-development/mark-tokenizer/commit/f39dbe8ce973ca7257beb42a438b139ff9d7fc63)] **deps-dev:** Bump cspell from 9.0.1 to 9.0.2 ([#214](https://github.com/flex-development/mark-tokenizer/issues/214))
- [[`df20df4`](https://github.com/flex-development/mark-tokenizer/commit/df20df477f5d1319d4d8d87f07c6b4c5ddd9052f)] **deps-dev:** Bump cspell from 9.0.2 to 9.2.0 ([#246](https://github.com/flex-development/mark-tokenizer/issues/246))
- [[`40d0b02`](https://github.com/flex-development/mark-tokenizer/commit/40d0b026a3b706f780037c71df25a77b1a66a5b7)] **deps-dev:** Bump dprint from 0.49.1 to 0.50.0 ([#211](https://github.com/flex-development/mark-tokenizer/issues/211))
- [[`5204846`](https://github.com/flex-development/mark-tokenizer/commit/52048463a5a7485125672c68af056048272f6966)] **deps-dev:** Bump dprint from 0.50.0 to 0.50.1 ([#257](https://github.com/flex-development/mark-tokenizer/issues/257))
- [[`41f1380`](https://github.com/flex-development/mark-tokenizer/commit/41f1380d03775fe7462f3b52b0f1dfbb7658e94d)] **deps-dev:** Bump editorconfig from 2.0.1 to 3.0.0 ([#233](https://github.com/flex-development/mark-tokenizer/issues/233))
- [[`e731127`](https://github.com/flex-development/mark-tokenizer/commit/e73112735cc405e578220e30d4a580efb07d4a89)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.3 to 4.2.4 ([#143](https://github.com/flex-development/mark-tokenizer/issues/143))
- [[`a55cb76`](https://github.com/flex-development/mark-tokenizer/commit/a55cb76e7b5e60cc7c1d75c9998a9642b0f97c31)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.4 to 4.2.5 ([#145](https://github.com/flex-development/mark-tokenizer/issues/145))
- [[`0495e94`](https://github.com/flex-development/mark-tokenizer/commit/0495e949b2ca30c8f3428b6caaa3e96d4dc92f9a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.5 to 4.3.1 ([#150](https://github.com/flex-development/mark-tokenizer/issues/150))
- [[`fe38ab4`](https://github.com/flex-development/mark-tokenizer/commit/fe38ab46a23ebd7325e5b2716e72338b18b9abd0)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.1 to 4.3.2 ([#165](https://github.com/flex-development/mark-tokenizer/issues/165))
- [[`580ed64`](https://github.com/flex-development/mark-tokenizer/commit/580ed64baa8620d78932b73df9ab9b7bff65e795)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.2 to 4.3.3 ([#176](https://github.com/flex-development/mark-tokenizer/issues/176))
- [[`5bc896d`](https://github.com/flex-development/mark-tokenizer/commit/5bc896dd245a8026b46d483c383b769c298b5a7a)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.3 to 4.3.4 ([#179](https://github.com/flex-development/mark-tokenizer/issues/179))
- [[`f516a42`](https://github.com/flex-development/mark-tokenizer/commit/f516a428480a14c417d66d29528986879a4bd297)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.4 to 4.3.5 ([#212](https://github.com/flex-development/mark-tokenizer/issues/212))
- [[`0061c4c`](https://github.com/flex-development/mark-tokenizer/commit/0061c4c42e81f3cd61e63e47b84b8cd6f4e84267)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.3.5 to 4.4.1 ([#217](https://github.com/flex-development/mark-tokenizer/issues/217))
- [[`78de4dd`](https://github.com/flex-development/mark-tokenizer/commit/78de4dd1060b1f918b20ea65aaefeaa075ed8246)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.1 to 4.4.2 ([#226](https://github.com/flex-development/mark-tokenizer/issues/226))
- [[`8674751`](https://github.com/flex-development/mark-tokenizer/commit/8674751c146c85889d16a7bb6a509c0b44b682aa)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.4.2 to 4.4.3 ([#229](https://github.com/flex-development/mark-tokenizer/issues/229))
- [[`15c8712`](https://github.com/flex-development/mark-tokenizer/commit/15c87128e3098fa3133892bfb41562455e36efa5)] **deps-dev:** Bump eslint-mdx from 3.3.1 to 3.3.2 ([#155](https://github.com/flex-development/mark-tokenizer/issues/155))
- [[`c9ba783`](https://github.com/flex-development/mark-tokenizer/commit/c9ba783677de5c1b5e4ab19ecc0d03bdeff53478)] **deps-dev:** Bump eslint-mdx from 3.3.2 to 3.4.0 ([#161](https://github.com/flex-development/mark-tokenizer/issues/161))
- [[`84cd45a`](https://github.com/flex-development/mark-tokenizer/commit/84cd45ac0b51fadd8360ba610d938dc8e4f98d26)] **deps-dev:** Bump eslint-mdx from 3.4.0 to 3.4.1 ([#181](https://github.com/flex-development/mark-tokenizer/issues/181))
- [[`548197c`](https://github.com/flex-development/mark-tokenizer/commit/548197c860c1807daf632e05e22efc039a6d38fd)] **deps-dev:** Bump eslint-mdx from 3.4.1 to 3.4.2 ([#208](https://github.com/flex-development/mark-tokenizer/issues/208))
- [[`af49ba2`](https://github.com/flex-development/mark-tokenizer/commit/af49ba22d301efa81156d6f21c68ffa067536909)] **deps-dev:** Bump eslint-mdx from 3.4.2 to 3.6.0 ([#241](https://github.com/flex-development/mark-tokenizer/issues/241))
- [[`290f868`](https://github.com/flex-development/mark-tokenizer/commit/290f868ec5d7707f672b6cef9bf9b1e441c6b6b9)] **deps-dev:** Bump eslint-mdx from 3.6.0 to 3.6.2 ([#261](https://github.com/flex-development/mark-tokenizer/issues/261))
- [[`138d2bb`](https://github.com/flex-development/mark-tokenizer/commit/138d2bb6038da87a5bda8def41e35e6dcb4247bf)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.10 to 50.6.11 ([#184](https://github.com/flex-development/mark-tokenizer/issues/184))
- [[`0c4ff79`](https://github.com/flex-development/mark-tokenizer/commit/0c4ff7933c1f49f3020f3e2c4382a127be55691e)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.11 to 50.6.14 ([#202](https://github.com/flex-development/mark-tokenizer/issues/202))
- [[`db71656`](https://github.com/flex-development/mark-tokenizer/commit/db716566ca20e5628fca5ca18fa89caeaeaf7b5d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.14 to 50.6.16 ([#205](https://github.com/flex-development/mark-tokenizer/issues/205))
- [[`d7324d9`](https://github.com/flex-development/mark-tokenizer/commit/d7324d9a578f423c0ae86f18c641804c3582d83d)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.16 to 50.6.17 ([#206](https://github.com/flex-development/mark-tokenizer/issues/206))
- [[`1761760`](https://github.com/flex-development/mark-tokenizer/commit/1761760b16e2d8a551fe2427afd43650abe4b9fc)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.17 to 50.7.1 ([#223](https://github.com/flex-development/mark-tokenizer/issues/223))
- [[`3a55802`](https://github.com/flex-development/mark-tokenizer/commit/3a55802a7be752bba4efb2488a1676b7d699fffe)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.9 to 50.6.10 ([#183](https://github.com/flex-development/mark-tokenizer/issues/183))
- [[`7a9ac91`](https://github.com/flex-development/mark-tokenizer/commit/7a9ac91fbad962342fe15674f282cd7db4227c2b)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.7.1 to 50.8.0 ([#232](https://github.com/flex-development/mark-tokenizer/issues/232))
- [[`ed953a7`](https://github.com/flex-development/mark-tokenizer/commit/ed953a7c703a35b81a3a47c037c91f4c06530b22)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.8.0 to 51.0.1 ([#234](https://github.com/flex-development/mark-tokenizer/issues/234))
- [[`f0d1ce0`](https://github.com/flex-development/mark-tokenizer/commit/f0d1ce093359a375fa50feb1b9de918e2df607cb)] **deps-dev:** Bump eslint-plugin-jsdoc from 51.0.1 to 54.1.0 ([#260](https://github.com/flex-development/mark-tokenizer/issues/260))
- [[`cd62b99`](https://github.com/flex-development/mark-tokenizer/commit/cd62b992f4d36e97c5740cccf453ad46366098de)] **deps-dev:** Bump eslint-plugin-jsonc from 2.20.0 to 2.20.1 ([#215](https://github.com/flex-development/mark-tokenizer/issues/215))
- [[`d34646c`](https://github.com/flex-development/mark-tokenizer/commit/d34646c94af479f23e2ba0fcfd4ec22f77ebf951)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.1 to 3.3.2 ([#156](https://github.com/flex-development/mark-tokenizer/issues/156))
- [[`9ffea73`](https://github.com/flex-development/mark-tokenizer/commit/9ffea730861beb956b851330c8d2660a6ea791f1)] **deps-dev:** Bump eslint-plugin-mdx from 3.3.2 to 3.4.0 ([#162](https://github.com/flex-development/mark-tokenizer/issues/162))
- [[`fceed53`](https://github.com/flex-development/mark-tokenizer/commit/fceed5301430d54a057ab4ef0e9a13fe4375515d)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.0 to 3.4.1 ([#182](https://github.com/flex-development/mark-tokenizer/issues/182))
- [[`e23376e`](https://github.com/flex-development/mark-tokenizer/commit/e23376ed47bd7f141314c35401365085b6df65c9)] **deps-dev:** Bump eslint-plugin-mdx from 3.4.1 to 3.4.2 ([#207](https://github.com/flex-development/mark-tokenizer/issues/207))
- [[`ad5e31b`](https://github.com/flex-development/mark-tokenizer/commit/ad5e31bea55c0d129dc143e6bf4d5282206036f5)] **deps-dev:** Bump eslint-plugin-unicorn from 58.0.0 to 59.0.0 ([#186](https://github.com/flex-development/mark-tokenizer/issues/186))
- [[`b6f0087`](https://github.com/flex-development/mark-tokenizer/commit/b6f0087a23a085f312bfa49dc5ad6f2c6be4ac3d)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.0 to 59.0.1 ([#195](https://github.com/flex-development/mark-tokenizer/issues/195))
- [[`d5d033d`](https://github.com/flex-development/mark-tokenizer/commit/d5d033d7cdfae08220a33f51f397b5b31ada1b7b)] **deps-dev:** Bump eslint-plugin-unicorn from 59.0.1 to 60.0.0 ([#255](https://github.com/flex-development/mark-tokenizer/issues/255))
- [[`e94fa1b`](https://github.com/flex-development/mark-tokenizer/commit/e94fa1be62ef04b13c127a3132fe45e99ccbe57d)] **deps-dev:** Bump eslint-plugin-yml from 1.17.0 to 1.18.0 ([#180](https://github.com/flex-development/mark-tokenizer/issues/180))
- [[`9a86d12`](https://github.com/flex-development/mark-tokenizer/commit/9a86d1216b80e27c986946b2d18d2d19db1006c2)] **deps-dev:** Bump globals from 16.0.0 to 16.1.0 ([#196](https://github.com/flex-development/mark-tokenizer/issues/196))
- [[`1ca9923`](https://github.com/flex-development/mark-tokenizer/commit/1ca99234dbab61d5e15a8e7d7d0ddffdc4200e85)] **deps-dev:** Bump globals from 16.1.0 to 16.2.0 ([#216](https://github.com/flex-development/mark-tokenizer/issues/216))
- [[`96e807e`](https://github.com/flex-development/mark-tokenizer/commit/96e807e1b278a321cd1a39e3ba8e431af109f0a4)] **deps-dev:** Bump globals from 16.2.0 to 16.3.0 ([#247](https://github.com/flex-development/mark-tokenizer/issues/247))
- [[`0c13957`](https://github.com/flex-development/mark-tokenizer/commit/0c1395735a194a0493f808957909bbc218d0ae1d)] **deps-dev:** Bump remark-lint-no-unused-definitions from 4.0.1 to 4.0.2 in the remark group ([#167](https://github.com/flex-development/mark-tokenizer/issues/167))
- [[`8010d52`](https://github.com/flex-development/mark-tokenizer/commit/8010d5260281ff5c96e8de27633daa8e8c2427ea)] **deps-dev:** Bump sh-syntax from 0.4.2 to 0.5.1 ([#158](https://github.com/flex-development/mark-tokenizer/issues/158))
- [[`2307a35`](https://github.com/flex-development/mark-tokenizer/commit/2307a352ecb5a17f1db8d331ab63945a594add4b)] **deps-dev:** Bump sh-syntax from 0.5.1 to 0.5.6 ([#166](https://github.com/flex-development/mark-tokenizer/issues/166))
- [[`009e757`](https://github.com/flex-development/mark-tokenizer/commit/009e75775839bda794ccc2322be2859c46ca88f4)] **deps-dev:** Bump sh-syntax from 0.5.6 to 0.5.7 ([#175](https://github.com/flex-development/mark-tokenizer/issues/175))
- [[`c5f421e`](https://github.com/flex-development/mark-tokenizer/commit/c5f421ea17e6a8dd7f373432c27ba68248d914bd)] **deps-dev:** Bump sh-syntax from 0.5.7 to 0.5.8 ([#213](https://github.com/flex-development/mark-tokenizer/issues/213))
- [[`720b319`](https://github.com/flex-development/mark-tokenizer/commit/720b31943b62365296e91fe937aa03b6b9f9cb66)] **deps-dev:** Bump the commitlint group with 2 updates ([#197](https://github.com/flex-development/mark-tokenizer/issues/197))
- [[`cb8a6de`](https://github.com/flex-development/mark-tokenizer/commit/cb8a6de9ae1ff12f8e6a1943692afb02964f13af)] **deps-dev:** Bump the eslint group with 2 updates ([#160](https://github.com/flex-development/mark-tokenizer/issues/160))
- [[`71ed8ae`](https://github.com/flex-development/mark-tokenizer/commit/71ed8aefc99b1c7a17864cb8b50d1d6ce287f3a7)] **deps-dev:** Bump the eslint group with 2 updates ([#173](https://github.com/flex-development/mark-tokenizer/issues/173))
- [[`ceec22c`](https://github.com/flex-development/mark-tokenizer/commit/ceec22c6efebafd1653c7ffc2f9ec92ec35d7c55)] **deps-dev:** Bump the eslint group with 2 updates ([#177](https://github.com/flex-development/mark-tokenizer/issues/177))
- [[`883e221`](https://github.com/flex-development/mark-tokenizer/commit/883e221f4e2b8417dd61dbe5356df2b9c9e3e208)] **deps-dev:** Bump the eslint group with 2 updates ([#191](https://github.com/flex-development/mark-tokenizer/issues/191))
- [[`1f4aa6c`](https://github.com/flex-development/mark-tokenizer/commit/1f4aa6c2d6742182252addc48ce9ba73ace385cd)] **deps-dev:** Bump the eslint group with 2 updates ([#210](https://github.com/flex-development/mark-tokenizer/issues/210))
- [[`26648b7`](https://github.com/flex-development/mark-tokenizer/commit/26648b715d92c46f6295809b165ce10e64bffaa5)] **deps-dev:** Bump the eslint group with 2 updates ([#224](https://github.com/flex-development/mark-tokenizer/issues/224))
- [[`00c6935`](https://github.com/flex-development/mark-tokenizer/commit/00c69359cff08d28769527b845b8b01a06acaedd)] **deps-dev:** Bump the eslint group with 2 updates ([#236](https://github.com/flex-development/mark-tokenizer/issues/236))
- [[`c6cf3ef`](https://github.com/flex-development/mark-tokenizer/commit/c6cf3ef4b762dae74e9edc85640550b048957da9)] **deps-dev:** Bump the eslint group with 2 updates ([#243](https://github.com/flex-development/mark-tokenizer/issues/243))
- [[`e03bd16`](https://github.com/flex-development/mark-tokenizer/commit/e03bd16ab6e9c5a770f76e746752937527c2f347)] **deps-dev:** Bump the remark group with 2 updates ([#164](https://github.com/flex-development/mark-tokenizer/issues/164))
- [[`9e164f5`](https://github.com/flex-development/mark-tokenizer/commit/9e164f5b4f3c7f9bb7d9ae86193e04fbc7425a88)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#153](https://github.com/flex-development/mark-tokenizer/issues/153))
- [[`c9853b5`](https://github.com/flex-development/mark-tokenizer/commit/c9853b5515f5b982c1cd2ce4bb028a4872dad646)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#163](https://github.com/flex-development/mark-tokenizer/issues/163))
- [[`553f03b`](https://github.com/flex-development/mark-tokenizer/commit/553f03bf53642af5c73ae7c69dcb765a606b3aca)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#171](https://github.com/flex-development/mark-tokenizer/issues/171))
- [[`09cdd67`](https://github.com/flex-development/mark-tokenizer/commit/09cdd671db2c1ebd6b6960a892bf7763e5f8a25c)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#178](https://github.com/flex-development/mark-tokenizer/issues/178))
- [[`8aaafff`](https://github.com/flex-development/mark-tokenizer/commit/8aaafffaab6d69019df5b313edb365224237120f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#185](https://github.com/flex-development/mark-tokenizer/issues/185))
- [[`cafac87`](https://github.com/flex-development/mark-tokenizer/commit/cafac87c039ac14394d874526e4b439a0f9e707b)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#194](https://github.com/flex-development/mark-tokenizer/issues/194))
- [[`a33e327`](https://github.com/flex-development/mark-tokenizer/commit/a33e3271972b8b85d706579239ee5948032577e1)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#203](https://github.com/flex-development/mark-tokenizer/issues/203))
- [[`2ab54e9`](https://github.com/flex-development/mark-tokenizer/commit/2ab54e97f528583454e7b9ecb744776fecafac17)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#220](https://github.com/flex-development/mark-tokenizer/issues/220))
- [[`c59d771`](https://github.com/flex-development/mark-tokenizer/commit/c59d771df03edb7f5bc9d8b94d52df00eddfb3a2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#227](https://github.com/flex-development/mark-tokenizer/issues/227))
- [[`a34ce83`](https://github.com/flex-development/mark-tokenizer/commit/a34ce83665d1cfde0cb031eddf689577affd2477)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#230](https://github.com/flex-development/mark-tokenizer/issues/230))
- [[`5c51113`](https://github.com/flex-development/mark-tokenizer/commit/5c51113da911a6620ecdd1b2319b6ce6cd347931)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#256](https://github.com/flex-development/mark-tokenizer/issues/256))
- [[`d2172ba`](https://github.com/flex-development/mark-tokenizer/commit/d2172ba8c60936b5b8969d47c5c79c553105f2b4)] **deps-dev:** Bump typescript from 5.8.2 to 5.8.3 ([#159](https://github.com/flex-development/mark-tokenizer/issues/159))
- [[`1da9863`](https://github.com/flex-development/mark-tokenizer/commit/1da98633ceac4df88dc6ca3108dc6862dc65305b)] **deps:** Bump debug from 4.4.0 to 4.4.1 ([#204](https://github.com/flex-development/mark-tokenizer/issues/204))
- [[`4b919d4`](https://github.com/flex-development/mark-tokenizer/commit/4b919d430b3d7a0f226e815e4c132a644480e3b7)] **deps:** bump js-yaml from 4.1.0 to 4.1.1 ([#281](https://github.com/flex-development/mark-tokenizer/issues/281))
- [[`25d4b1a`](https://github.com/flex-development/mark-tokenizer/commit/25d4b1a3ca10efb2c1cfab39e47bb198672bd415)] **deps:** bump lodash from 4.17.21 to 4.17.23 ([#300](https://github.com/flex-development/mark-tokenizer/issues/300))
- [[`3e518e5`](https://github.com/flex-development/mark-tokenizer/commit/3e518e5ae43e24b27a9c216ae54721263a2593d0)] **deps:** bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#286](https://github.com/flex-development/mark-tokenizer/issues/286))
- [[`096f93a`](https://github.com/flex-development/mark-tokenizer/commit/096f93a6f6986f2b8febcbb95f3a1d3715f1bcd0)] **deps:** bump rollup from 4.35.0 to 4.59.0 ([#305](https://github.com/flex-development/mark-tokenizer/issues/305))
- [[`1b6a2b8`](https://github.com/flex-development/mark-tokenizer/commit/1b6a2b8617cbeb50913d002c55e1edb2cf8ce803)] **deps:** bump validator from 13.11.0 to 13.15.20 ([#278](https://github.com/flex-development/mark-tokenizer/issues/278))
- [[`5e7a832`](https://github.com/flex-development/mark-tokenizer/commit/5e7a8327af456322041d38ac66545048f3b2759f)] **deps:** bump validator from 13.15.20 to 13.15.23 ([#287](https://github.com/flex-development/mark-tokenizer/issues/287))
- [[`afeb905`](https://github.com/flex-development/mark-tokenizer/commit/afeb90584ed9bf7b7699da5b89ecef5c37d6745d)] **deps:** Bump vite from 6.2.3 to 6.2.4 ([#152](https://github.com/flex-development/mark-tokenizer/issues/152))
- [[`e67e6dc`](https://github.com/flex-development/mark-tokenizer/commit/e67e6dc5d15afb3fc1b12fd76f7beff5f517017f)] **deps:** Bump vite from 6.2.4 to 6.2.5 ([#157](https://github.com/flex-development/mark-tokenizer/issues/157))
- [[`71bf1ab`](https://github.com/flex-development/mark-tokenizer/commit/71bf1ab8e6ffbe3e9c425b82d3a2781fb6ef85d6)] **deps:** Bump vite from 6.2.5 to 6.2.6 ([#168](https://github.com/flex-development/mark-tokenizer/issues/168))

### :robot: Continuous Integration

- [[`ce240cb`](https://github.com/flex-development/mark-tokenizer/commit/ce240cbc0d2014b37087ed7efb79a7a5e2cb0d4a)] **deps:** bump actions/add-to-project from 1.0.2 to 2.0.0 ([#327](https://github.com/flex-development/mark-tokenizer/issues/327))
- [[`4a5ee0e`](https://github.com/flex-development/mark-tokenizer/commit/4a5ee0e52b917d06bf2d5fefb960c15fb806b71c)] **deps:** Bump actions/cache from 4.2.3 to 4.2.4 ([#250](https://github.com/flex-development/mark-tokenizer/issues/250))
- [[`abda7de`](https://github.com/flex-development/mark-tokenizer/commit/abda7de82bc12a0dc4cc84f76e73e355ab8e229e)] **deps:** bump actions/cache from 4.2.4 to 4.3.0 ([#274](https://github.com/flex-development/mark-tokenizer/issues/274))
- [[`8fff496`](https://github.com/flex-development/mark-tokenizer/commit/8fff496bd5a365217616e3ef31524aaa38e0bf71)] **deps:** bump actions/cache from 4.3.0 to 5.0.0 ([#294](https://github.com/flex-development/mark-tokenizer/issues/294))
- [[`d63f790`](https://github.com/flex-development/mark-tokenizer/commit/d63f7901549db3938a033d2c47a5dde147675248)] **deps:** bump actions/cache from 5.0.0 to 5.0.1 ([#296](https://github.com/flex-development/mark-tokenizer/issues/296))
- [[`a5cb73b`](https://github.com/flex-development/mark-tokenizer/commit/a5cb73b5a211a01f6ed5916dca74ffe5d0b8d883)] **deps:** bump actions/cache from 5.0.1 to 5.0.2 ([#299](https://github.com/flex-development/mark-tokenizer/issues/299))
- [[`70db59e`](https://github.com/flex-development/mark-tokenizer/commit/70db59e9f7e8ce0dfc893a4be5a529bd8d775da3)] **deps:** bump actions/cache from 5.0.2 to 5.0.3 ([#303](https://github.com/flex-development/mark-tokenizer/issues/303))
- [[`d10e99f`](https://github.com/flex-development/mark-tokenizer/commit/d10e99f4b457253e367c5e17940a3b15aead3586)] **deps:** bump actions/cache from 5.0.3 to 5.0.4 ([#310](https://github.com/flex-development/mark-tokenizer/issues/310))
- [[`193eb61`](https://github.com/flex-development/mark-tokenizer/commit/193eb615f88d0b3f7daf335e3ae555804b39d67d)] **deps:** bump actions/cache from 5.0.4 to 5.0.5 ([#322](https://github.com/flex-development/mark-tokenizer/issues/322))
- [[`959f5b1`](https://github.com/flex-development/mark-tokenizer/commit/959f5b1ce67c8c8b3cf07015e84445fb5aef4b32)] **deps:** Bump actions/checkout from 4.2.2 to 5.0.0 ([#253](https://github.com/flex-development/mark-tokenizer/issues/253))
- [[`a56503b`](https://github.com/flex-development/mark-tokenizer/commit/a56503bd54ea806c9710613c8e9f314790bc6a74)] **deps:** bump actions/checkout from 5.0.0 to 5.0.1 ([#282](https://github.com/flex-development/mark-tokenizer/issues/282))
- [[`0639cb5`](https://github.com/flex-development/mark-tokenizer/commit/0639cb5a8ba7032c9bd0dd053b4d5bf8793244ae)] **deps:** bump actions/checkout from 5.0.1 to 6.0.0 ([#284](https://github.com/flex-development/mark-tokenizer/issues/284))
- [[`6679a2a`](https://github.com/flex-development/mark-tokenizer/commit/6679a2a2a91b1e3d93aca2324545fd62f2302e48)] **deps:** bump actions/checkout from 6.0.0 to 6.0.1 ([#289](https://github.com/flex-development/mark-tokenizer/issues/289))
- [[`c33b2d4`](https://github.com/flex-development/mark-tokenizer/commit/c33b2d4b29c32ecffb2faae63fefd739404048e7)] **deps:** bump actions/checkout from 6.0.1 to 6.0.2 ([#301](https://github.com/flex-development/mark-tokenizer/issues/301))
- [[`7415a13`](https://github.com/flex-development/mark-tokenizer/commit/7415a13ba1d202f775ec291fae782921afaae115)] **deps:** Bump actions/create-github-app-token from 1.11.7 to 1.12.0 ([#146](https://github.com/flex-development/mark-tokenizer/issues/146))
- [[`1ac4292`](https://github.com/flex-development/mark-tokenizer/commit/1ac429297220b1bb1c1c15abacc86ec71c1fa2fd)] **deps:** Bump actions/create-github-app-token from 1.12.0 to 2.0.2 ([#154](https://github.com/flex-development/mark-tokenizer/issues/154))
- [[`e7c1fe8`](https://github.com/flex-development/mark-tokenizer/commit/e7c1fe856abeb6bfe67dcebb0c8f70798e763627)] **deps:** Bump actions/create-github-app-token from 2.0.2 to 2.0.3 ([#190](https://github.com/flex-development/mark-tokenizer/issues/190))
- [[`02d8522`](https://github.com/flex-development/mark-tokenizer/commit/02d8522beb8b9683fc7af996fb6380145fa82e70)] **deps:** Bump actions/create-github-app-token from 2.0.3 to 2.0.6 ([#192](https://github.com/flex-development/mark-tokenizer/issues/192))
- [[`4427d16`](https://github.com/flex-development/mark-tokenizer/commit/4427d162468d0834f5a1828ca31b065bcbfb1c4d)] **deps:** Bump actions/create-github-app-token from 2.0.6 to 2.1.1 ([#254](https://github.com/flex-development/mark-tokenizer/issues/254))
- [[`2f974dc`](https://github.com/flex-development/mark-tokenizer/commit/2f974dc3f471fff1dda1c17f25d14a0a12b4b84a)] **deps:** bump actions/create-github-app-token from 2.1.1 to 2.1.4 ([#271](https://github.com/flex-development/mark-tokenizer/issues/271))
- [[`533f2bb`](https://github.com/flex-development/mark-tokenizer/commit/533f2bbd9fd2a1301e3af9a07fbb1d70a63f0d99)] **deps:** bump actions/create-github-app-token from 2.1.4 to 2.2.0 ([#285](https://github.com/flex-development/mark-tokenizer/issues/285))
- [[`a5a5f51`](https://github.com/flex-development/mark-tokenizer/commit/a5a5f5178175f3f58fac94371d118dc99d933a11)] **deps:** bump actions/create-github-app-token from 2.2.0 to 2.2.1 ([#291](https://github.com/flex-development/mark-tokenizer/issues/291))
- [[`18383ac`](https://github.com/flex-development/mark-tokenizer/commit/18383ac6e0e34dda9372d10a428040fc3943a422)] **deps:** bump actions/create-github-app-token from 2.2.1 to 3.0.0 ([#309](https://github.com/flex-development/mark-tokenizer/issues/309))
- [[`25678d5`](https://github.com/flex-development/mark-tokenizer/commit/25678d5d9be262b6175462bae6cc71dc3b5502fa)] **deps:** bump actions/create-github-app-token from 3.0.0 to 3.1.1 ([#320](https://github.com/flex-development/mark-tokenizer/issues/320))
- [[`70e4f9b`](https://github.com/flex-development/mark-tokenizer/commit/70e4f9bf13116273ba59a8ea82ebd943139ccb89)] **deps:** bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#328](https://github.com/flex-development/mark-tokenizer/issues/328))
- [[`7fae9c7`](https://github.com/flex-development/mark-tokenizer/commit/7fae9c72932864b2e697c9b1edc3bfdc7ef3e85e)] **deps:** bump actions/github-script from 7.0.1 to 8.0.0 ([#267](https://github.com/flex-development/mark-tokenizer/issues/267))
- [[`2d37fff`](https://github.com/flex-development/mark-tokenizer/commit/2d37fff617e55373b500c6c1f5fc35e0c9b44090)] **deps:** bump actions/github-script from 8.0.0 to 9.0.0 ([#319](https://github.com/flex-development/mark-tokenizer/issues/319))
- [[`2091fbe`](https://github.com/flex-development/mark-tokenizer/commit/2091fbe462cbdd95c14b31f84d90875b9e098e1b)] **deps:** Bump actions/setup-node from 4.3.0 to 4.4.0 ([#169](https://github.com/flex-development/mark-tokenizer/issues/169))
- [[`36b2dfc`](https://github.com/flex-development/mark-tokenizer/commit/36b2dfcae1bfd844b68d8e88449b40482ba18c6d)] **deps:** bump actions/setup-node from 4.4.0 to 6.0.0 ([#275](https://github.com/flex-development/mark-tokenizer/issues/275))
- [[`8bb0c06`](https://github.com/flex-development/mark-tokenizer/commit/8bb0c06bb4fc18bde36ba46d86832853e640c047)] **deps:** bump actions/setup-node from 6.0.0 to 6.1.0 ([#288](https://github.com/flex-development/mark-tokenizer/issues/288))
- [[`3e7091f`](https://github.com/flex-development/mark-tokenizer/commit/3e7091fcad07ee5be58279341ea4fe8dd6b65b1b)] **deps:** bump actions/setup-node from 6.1.0 to 6.2.0 ([#298](https://github.com/flex-development/mark-tokenizer/issues/298))
- [[`e095724`](https://github.com/flex-development/mark-tokenizer/commit/e095724f20da04caa27db29a01ea0cb8cc58ae00)] **deps:** bump actions/setup-node from 6.2.0 to 6.3.0 ([#308](https://github.com/flex-development/mark-tokenizer/issues/308))
- [[`2811ac7`](https://github.com/flex-development/mark-tokenizer/commit/2811ac797f053625d7b92f4dafb94a289560bd8a)] **deps:** bump actions/setup-node from 6.3.0 to 6.4.0 ([#323](https://github.com/flex-development/mark-tokenizer/issues/323))
- [[`abd1225`](https://github.com/flex-development/mark-tokenizer/commit/abd12258613740569f805105e19f8ac2b0f9aa3d)] **deps:** bump actions/upload-artifact from 4.6.2 to 5.0.0 ([#277](https://github.com/flex-development/mark-tokenizer/issues/277))
- [[`707f8ea`](https://github.com/flex-development/mark-tokenizer/commit/707f8ea261528dde89bf465805fc61edd69db15f)] **deps:** bump actions/upload-artifact from 5.0.0 to 6.0.0 ([#295](https://github.com/flex-development/mark-tokenizer/issues/295))
- [[`7b18066`](https://github.com/flex-development/mark-tokenizer/commit/7b180664c035844a52a85187df0100a25aa686b4)] **deps:** bump actions/upload-artifact from 6.0.0 to 7.0.0 ([#306](https://github.com/flex-development/mark-tokenizer/issues/306))
- [[`0f6ce53`](https://github.com/flex-development/mark-tokenizer/commit/0f6ce5331f885c6cd8925a15b231eb8cb8cb8fd1)] **deps:** bump actions/upload-artifact from 7.0.0 to 7.0.1 ([#321](https://github.com/flex-development/mark-tokenizer/issues/321))
- [[`6bee6fd`](https://github.com/flex-development/mark-tokenizer/commit/6bee6fd0b7428821cbfd70a6504e0e89d3b102d6)] **deps:** bump andstor/file-existence-action from 3.0.0 to 3.1.0 ([#316](https://github.com/flex-development/mark-tokenizer/issues/316))
- [[`a7b6e4d`](https://github.com/flex-development/mark-tokenizer/commit/a7b6e4d73b095b69f42704d99efb3d82e9a1f0ce)] **deps:** Bump codecov/codecov-action from 5.4.0 to 5.4.2 ([#170](https://github.com/flex-development/mark-tokenizer/issues/170))
- [[`65351f0`](https://github.com/flex-development/mark-tokenizer/commit/65351f0226b1c4db896ec4cbf69d2d6ee3346f8a)] **deps:** Bump codecov/codecov-action from 5.4.2 to 5.4.3 ([#209](https://github.com/flex-development/mark-tokenizer/issues/209))
- [[`e25f9d1`](https://github.com/flex-development/mark-tokenizer/commit/e25f9d1308f7b9f5ccf907d3f790b52f270771cb)] **deps:** Bump codecov/codecov-action from 5.4.3 to 5.5.0 ([#264](https://github.com/flex-development/mark-tokenizer/issues/264))
- [[`a7496fd`](https://github.com/flex-development/mark-tokenizer/commit/a7496fd4b669351b176508f56922fd0bbd3947d2)] **deps:** bump codecov/codecov-action from 5.5.0 to 5.5.1 ([#268](https://github.com/flex-development/mark-tokenizer/issues/268))
- [[`512a4c1`](https://github.com/flex-development/mark-tokenizer/commit/512a4c1c59c4fffa096c2a9c2936b344b121c3c4)] **deps:** bump codecov/codecov-action from 5.5.1 to 5.5.2 ([#292](https://github.com/flex-development/mark-tokenizer/issues/292))
- [[`920c467`](https://github.com/flex-development/mark-tokenizer/commit/920c4676881fc6067d928baa935ba34a04e9bd5b)] **deps:** bump codecov/codecov-action from 5.5.2 to 5.5.3 ([#311](https://github.com/flex-development/mark-tokenizer/issues/311))
- [[`f68c7ea`](https://github.com/flex-development/mark-tokenizer/commit/f68c7ea0be1e73a3db14b557e1528eb006e56b0b)] **deps:** bump codecov/codecov-action from 5.5.3 to 6.0.0 ([#314](https://github.com/flex-development/mark-tokenizer/issues/314))
- [[`eda9f14`](https://github.com/flex-development/mark-tokenizer/commit/eda9f1400dbd58f4873e39676d8241ab88dfd973)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.2.0 to 6.3.0 ([#148](https://github.com/flex-development/mark-tokenizer/issues/148))
- [[`626c06e`](https://github.com/flex-development/mark-tokenizer/commit/626c06e3146ae244329e48ee1b86aac46b8dc127)] **deps:** bump crazy-max/ghaction-import-gpg from 6.3.0 to 7.0.0 ([#307](https://github.com/flex-development/mark-tokenizer/issues/307))
- [[`a13a202`](https://github.com/flex-development/mark-tokenizer/commit/a13a202b63b850acd5d3aeaec282a4d95d0af22a)] **deps:** Bump GitGuardian/ggshield-action from 1.37.0 to 1.38.0 ([#147](https://github.com/flex-development/mark-tokenizer/issues/147))
- [[`41280ad`](https://github.com/flex-development/mark-tokenizer/commit/41280adb82602d0943fa313a28bbafc988239c38)] **deps:** Bump GitGuardian/ggshield-action from 1.38.0 to 1.39.0 ([#188](https://github.com/flex-development/mark-tokenizer/issues/188))
- [[`950d496`](https://github.com/flex-development/mark-tokenizer/commit/950d496fd29e8489c6e6559b16cbd7e7879bee99)] **deps:** Bump GitGuardian/ggshield-action from 1.39.0 to 1.41.0 ([#240](https://github.com/flex-development/mark-tokenizer/issues/240))
- [[`62e264a`](https://github.com/flex-development/mark-tokenizer/commit/62e264a2e924d954bd681aa91a3b2accdbe56227)] **deps:** Bump GitGuardian/ggshield-action from 1.41.0 to 1.42.0 ([#249](https://github.com/flex-development/mark-tokenizer/issues/249))
- [[`f4bf9f8`](https://github.com/flex-development/mark-tokenizer/commit/f4bf9f8b0f69e5db51d17a7d94c8fa9d9e6b0c68)] **deps:** bump GitGuardian/ggshield-action from 1.42.0 to 1.43.0 ([#265](https://github.com/flex-development/mark-tokenizer/issues/265))
- [[`3889d58`](https://github.com/flex-development/mark-tokenizer/commit/3889d5860811675692d9ba1e807ab8dda6a9cc61)] **deps:** bump GitGuardian/ggshield-action from 1.43.0 to 1.44.0 ([#279](https://github.com/flex-development/mark-tokenizer/issues/279))
- [[`db76cd0`](https://github.com/flex-development/mark-tokenizer/commit/db76cd03c4621ab7f576b1d0fec18fba69f34d3a)] **deps:** bump GitGuardian/ggshield-action from 1.44.0 to 1.45.0 ([#283](https://github.com/flex-development/mark-tokenizer/issues/283))
- [[`68cff29`](https://github.com/flex-development/mark-tokenizer/commit/68cff295bc65ba9042ef5ef8f6aafba0f892427b)] **deps:** bump GitGuardian/ggshield-action from 1.45.0 to 1.46.0 ([#297](https://github.com/flex-development/mark-tokenizer/issues/297))
- [[`8bae128`](https://github.com/flex-development/mark-tokenizer/commit/8bae128582d8f165a64364500628e7e29e2f6e2f)] **deps:** bump GitGuardian/ggshield-action from 1.46.0 to 1.47.0 ([#302](https://github.com/flex-development/mark-tokenizer/issues/302))
- [[`308dba3`](https://github.com/flex-development/mark-tokenizer/commit/308dba3e4f36a389c365e81d1c35c1f4814fbc7e)] **deps:** bump GitGuardian/ggshield-action from 1.47.0 to 1.48.0 ([#304](https://github.com/flex-development/mark-tokenizer/issues/304))
- [[`664c6ef`](https://github.com/flex-development/mark-tokenizer/commit/664c6ef9658a150ce7e94341fcfedb555c4948ce)] **deps:** bump GitGuardian/ggshield-action from 1.48.0 to 1.49.0 ([#315](https://github.com/flex-development/mark-tokenizer/issues/315))
- [[`85063ce`](https://github.com/flex-development/mark-tokenizer/commit/85063cef550420b3f46d0d698d1020c9d6eb5afd)] **deps:** bump GitGuardian/ggshield-action from 1.49.0 to 1.50.0 ([#324](https://github.com/flex-development/mark-tokenizer/issues/324))
- [[`9b5411b`](https://github.com/flex-development/mark-tokenizer/commit/9b5411b691f92a50e06bbf78bc5fbff4910baa89)] **deps:** bump GitGuardian/ggshield-action from 1.50.0 to 1.50.3 ([#326](https://github.com/flex-development/mark-tokenizer/issues/326))
- [[`90b960f`](https://github.com/flex-development/mark-tokenizer/commit/90b960f5cb1e361ed29f9220b51e19d7e077da8e)] **deps:** bump kaisugi/action-regex-match from 1.0.1 to 1.0.2 ([#290](https://github.com/flex-development/mark-tokenizer/issues/290))
- [[`86dae7e`](https://github.com/flex-development/mark-tokenizer/commit/86dae7e7af478af05885a86688c4d82861ec8c52)] **deps:** bump octokit/graphql-action from 2.3.2 to 3.0.0 ([#280](https://github.com/flex-development/mark-tokenizer/issues/280))
- [[`ef29917`](https://github.com/flex-development/mark-tokenizer/commit/ef299172e33da8dc0c794e488b30163349edd527)] **deps:** bump octokit/graphql-action from 3.0.0 to 3.0.2 ([#293](https://github.com/flex-development/mark-tokenizer/issues/293))

## 1.0.0-alpha.1 (2025-03-25)

### :package: Build

- [[`e70669c`](https://github.com/flex-development/mark-tokenizer/commit/e70669cce01e8fc722e34729a3243e7583d92996)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.2.0 to 2.2.2 ([#5](https://github.com/flex-development/mark-tokenizer/issues/5))
- [[`3ff06fc`](https://github.com/flex-development/mark-tokenizer/commit/3ff06fc061b5998acbcdbfb95ada3a7e06d294fd)] **deps-dev:** Bump cspell from 8.8.4 to 8.9.1 ([#8](https://github.com/flex-development/mark-tokenizer/issues/8))
- [[`db04218`](https://github.com/flex-development/mark-tokenizer/commit/db04218935fe8b686e07bcc820b7a5c052976166)] **deps-dev:** Bump dprint from 0.46.2 to 0.46.3 ([#4](https://github.com/flex-development/mark-tokenizer/issues/4))
- [[`917a7d3`](https://github.com/flex-development/mark-tokenizer/commit/917a7d3b7c1a0d247723c2390eb1300ad965ed25)] **deps-dev:** Bump dprint from 0.49.0 to 0.49.1 ([#126](https://github.com/flex-development/mark-tokenizer/issues/126))
- [[`d5a7d01`](https://github.com/flex-development/mark-tokenizer/commit/d5a7d0173e4a5d7446ffd3d8e364e8d92fcd6d12)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.8.3 to 3.8.4 ([#116](https://github.com/flex-development/mark-tokenizer/issues/116))
- [[`eecce0a`](https://github.com/flex-development/mark-tokenizer/commit/eecce0a60550b8a20fc31080e96933d1d3cfac7d)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.8.4 to 4.1.0 ([#121](https://github.com/flex-development/mark-tokenizer/issues/121))
- [[`776b1d7`](https://github.com/flex-development/mark-tokenizer/commit/776b1d701826c67ebc23a0c1d0e2045ae85f327b)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.1.0 to 4.2.1 ([#123](https://github.com/flex-development/mark-tokenizer/issues/123))
- [[`7785172`](https://github.com/flex-development/mark-tokenizer/commit/7785172f06d365cd0e0dfb7988ded37f2b604dd4)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.1 to 4.2.2 ([#125](https://github.com/flex-development/mark-tokenizer/issues/125))
- [[`c69a3ec`](https://github.com/flex-development/mark-tokenizer/commit/c69a3ecb9080d0ea198151272f15841c75c66800)] **deps-dev:** Bump eslint-import-resolver-typescript from 4.2.2 to 4.2.3 ([#136](https://github.com/flex-development/mark-tokenizer/issues/136))
- [[`0bb3ace`](https://github.com/flex-development/mark-tokenizer/commit/0bb3acef88c59bde115622226d955564ec9976b2)] **deps-dev:** Bump eslint-mdx from 3.2.0 to 3.3.1 ([#138](https://github.com/flex-development/mark-tokenizer/issues/138))
- [[`b5032f7`](https://github.com/flex-development/mark-tokenizer/commit/b5032f7dffcccf7806f1cd1b41b119f7a4ccb41b)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.3 to 50.6.6 ([#115](https://github.com/flex-development/mark-tokenizer/issues/115))
- [[`03354f0`](https://github.com/flex-development/mark-tokenizer/commit/03354f0886ca405fffcaeb16451334ae6330e852)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.6 to 50.6.7 ([#122](https://github.com/flex-development/mark-tokenizer/issues/122))
- [[`7e1f3f6`](https://github.com/flex-development/mark-tokenizer/commit/7e1f3f67fe7bb8ad7873787388b4ccebed436b96)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.7 to 50.6.8 ([#124](https://github.com/flex-development/mark-tokenizer/issues/124))
- [[`3c2e48c`](https://github.com/flex-development/mark-tokenizer/commit/3c2e48c1d4dafa92afc0de15ab712913e1b578fc)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.8 to 50.6.9 ([#133](https://github.com/flex-development/mark-tokenizer/issues/133))
- [[`d20a7a2`](https://github.com/flex-development/mark-tokenizer/commit/d20a7a2b0a16a14cdee72a8ee0ab86d86186f42e)] **deps-dev:** Bump eslint-plugin-jsonc from 2.19.1 to 2.20.0 ([#137](https://github.com/flex-development/mark-tokenizer/issues/137))
- [[`22bfb07`](https://github.com/flex-development/mark-tokenizer/commit/22bfb07d816f71ddfdfcabba525c870faf22beb0)] **deps-dev:** bump eslint-plugin-mdx from 3.2.0 to 3.3.1
- [[`4d1dfe2`](https://github.com/flex-development/mark-tokenizer/commit/4d1dfe2044ab1ee5b2e96df45f44eda81f3a4a75)] **deps-dev:** Bump eslint-plugin-unicorn from 57.0.0 to 58.0.0 ([#132](https://github.com/flex-development/mark-tokenizer/issues/132))
- [[`41485da`](https://github.com/flex-development/mark-tokenizer/commit/41485da23f0b41f4f57afd41385d2f30081d6bba)] **deps-dev:** Bump globals from 15.5.0 to 15.6.0 ([#2](https://github.com/flex-development/mark-tokenizer/issues/2))
- [[`788e7f8`](https://github.com/flex-development/mark-tokenizer/commit/788e7f8a3911d08c4eb5549e483bc251d35e3fe7)] **deps-dev:** Bump the eslint group with 2 updates ([#131](https://github.com/flex-development/mark-tokenizer/issues/131))
- [[`16980c9`](https://github.com/flex-development/mark-tokenizer/commit/16980c937fa5163de9be5685d0b44699fd7553fd)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#114](https://github.com/flex-development/mark-tokenizer/issues/114))
- [[`a69a2eb`](https://github.com/flex-development/mark-tokenizer/commit/a69a2eba06e17c3245fac1dbe97e5a7a526074d2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#130](https://github.com/flex-development/mark-tokenizer/issues/130))
- [[`19ff6cc`](https://github.com/flex-development/mark-tokenizer/commit/19ff6cc84133922a4bae85c3427d7817936e9e91)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#134](https://github.com/flex-development/mark-tokenizer/issues/134))
- [[`93a466f`](https://github.com/flex-development/mark-tokenizer/commit/93a466f45fee9494a5ff0bb1ed3577a25749a0ef)] **deps-dev:** Bump the vitest group with 2 updates ([#7](https://github.com/flex-development/mark-tokenizer/issues/7))
- [[`1dbef66`](https://github.com/flex-development/mark-tokenizer/commit/1dbef6600206d99318b13056d1cffad165582721)] **deps-dev:** Bump the vitest group with 3 updates ([#120](https://github.com/flex-development/mark-tokenizer/issues/120))
- [[`3f445b6`](https://github.com/flex-development/mark-tokenizer/commit/3f445b6ba1928d0588a31d8bdb4d82b7a756df8f)] **deps:** bump @flex-development/vfile-reader from 3.1.1 to 3.1.2
- [[`c11f97c`](https://github.com/flex-development/mark-tokenizer/commit/c11f97cba76608c31b90ecdeaf4aa83a62d56e1e)] **deps:** Bump debug from 4.3.5 to 4.4.0 ([#112](https://github.com/flex-development/mark-tokenizer/issues/112))
- [[`2b18a33`](https://github.com/flex-development/mark-tokenizer/commit/2b18a33a6551a5c7c87fb993a629f857a5e3c4db)] **deps:** Bump micromark-util-chunked from 2.0.0 to 2.0.1 ([#111](https://github.com/flex-development/mark-tokenizer/issues/111))
- [[`a9b0b44`](https://github.com/flex-development/mark-tokenizer/commit/a9b0b44964e7917d139aa75304454a1e34733085)] **deps:** Bump vite from 6.2.1 to 6.2.3 ([#139](https://github.com/flex-development/mark-tokenizer/issues/139))

### :robot: Continuous Integration

- [[`08be546`](https://github.com/flex-development/mark-tokenizer/commit/08be5468e2147d14bc6292989bee14959400a16b)] **deps:** Bump actions/cache from 4.2.2 to 4.2.3 ([#129](https://github.com/flex-development/mark-tokenizer/issues/129))
- [[`a4dd862`](https://github.com/flex-development/mark-tokenizer/commit/a4dd862325eec976304fdd06d08af306c9b98d0b)] **deps:** Bump actions/create-github-app-token from 1.11.5 to 1.11.6 ([#110](https://github.com/flex-development/mark-tokenizer/issues/110))
- [[`c09bd92`](https://github.com/flex-development/mark-tokenizer/commit/c09bd9222177e07e62de5fe559de9a2eb17a772d)] **deps:** Bump actions/create-github-app-token from 1.11.6 to 1.11.7 ([#128](https://github.com/flex-development/mark-tokenizer/issues/128))
- [[`c267041`](https://github.com/flex-development/mark-tokenizer/commit/c26704150a73b2b6f4721391c2f3f6107b9aeedb)] **deps:** Bump actions/setup-node from 4.0.2 to 4.0.4 ([#85](https://github.com/flex-development/mark-tokenizer/issues/85))
- [[`60bacd0`](https://github.com/flex-development/mark-tokenizer/commit/60bacd0bd47fe1bc9526246cb9e35ad0f98f0335)] **deps:** Bump actions/upload-artifact from 4.6.1 to 4.6.2 ([#127](https://github.com/flex-development/mark-tokenizer/issues/127))
- [[`b794ee2`](https://github.com/flex-development/mark-tokenizer/commit/b794ee2719f405970e3eec94b728cfaeddd64747)] **deps:** Bump GitGuardian/ggshield-action from 1.36.0 to 1.37.0 ([#113](https://github.com/flex-development/mark-tokenizer/issues/113))

### :pencil: Documentation

- [[`977cc56`](https://github.com/flex-development/mark-tokenizer/commit/977cc562024cd04612827df1453810be90ac1edc)] what is this?
- [[`4690e69`](https://github.com/flex-development/mark-tokenizer/commit/4690e69306651f1071fa299ed4b445245abba86e)] when should i use this?

### :sparkles: Features

- [[`a4837a7`](https://github.com/flex-development/mark-tokenizer/commit/a4837a7d1a9c63036ed522c0e844cd7c0ed78428)] `Lexer`, `tokenize`
- [[`7ba5585`](https://github.com/flex-development/mark-tokenizer/commit/7ba55853eb39fc012cb0470317fa440d3f901e23)] buffer chunks
- [[`fae10c3`](https://github.com/flex-development/mark-tokenizer/commit/fae10c3fe2e867e8c8842e5a77f60c1a81bf080b)] construct records
- [[`d30832e`](https://github.com/flex-development/mark-tokenizer/commit/d30832ed296f2fa6bc2cd77ba12c258c417103d7)] stream support

### :bug: Fixes

- [[`3a8f8bd`](https://github.com/flex-development/mark-tokenizer/commit/3a8f8bde885e68b1be9690dbfcd711b8b132d5f5)] [`createTokenizer`] `moveOnBreak` logic at end-of-file
- [[`521ba38`](https://github.com/flex-development/mark-tokenizer/commit/521ba38bea139847710101d54beef9b3e57c40f8)] [`createTokenizer`] do not move on `codes.empty`
- [[`1442482`](https://github.com/flex-development/mark-tokenizer/commit/14424827d0d16c763ceed3a210ca14d82a9213e4)] tail token restore

### :house_with_garden: Housekeeping

- [[`d1f4367`](https://github.com/flex-development/mark-tokenizer/commit/d1f4367bd2b2378fdb87cdd641ccb78cc2f87b98)] `.mts` migration and project rename
- [[`404b4ed`](https://github.com/flex-development/mark-tokenizer/commit/404b4edc8dc8fae5ca082d74dd4eec37d4db9cfb)] initial commit
- [[`e80df68`](https://github.com/flex-development/mark-tokenizer/commit/e80df68d44f77244eca75062ec8dde625c3536bc)] project rename
- [[`874267c`](https://github.com/flex-development/mark-tokenizer/commit/874267cd506800dac471c4d133e1532623c361af)] **tests:** refactor token snaphot serializer

### :mechanical_arm: Refactors

- [[`85f91f2`](https://github.com/flex-development/mark-tokenizer/commit/85f91f22fbf2dcb23c07fae8eaf5b552841d15d5)] api
- [[`3d662fc`](https://github.com/flex-development/mark-tokenizer/commit/3d662fc675a0a92679b9fd040acd929b1a7f610a)] api


















