/**
 * Advisories `npm run audit:npm` lets through, as a stopgap until a release fixes them.
 *
 * Each entry carries its reason and the condition for removing it,
 * and an entry whose advisory is no longer reported fails the audit,
 * so this list cannot outlive the reasons it was written for.
 *
 * @type {Array<NpmAuditType.IgnoredAdvisory>}
 */
const IGNORED_ADVISORIES = [
  {
    id: 'GHSA-25mm-r35j-6hgm',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-mhqm-9wj8-w7r4',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-jmj2-9c5q-vw73',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-hqgx-p3r3-2cfg',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-gvrf-jx37-rjv5',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-6wwr-g865-f46r',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-4pf9-5fpx-xmr6',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-3wwj-8j6r-q339',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-98v3-7xjr-fg83',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-wpwg-r92p-fjjh',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-rgjp-p5j7-w36x',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-qv2w-fc3h-pm27',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-p96f-8xj2-g85p',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-mpg7-vg3p-wc3m',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-ffhw-4r4q-5cwv',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-7c32-79xj-j3jp',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-72fp-85cc-g945',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-xm6h-2993-3ch9',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
  {
    id: 'GHSA-9hmx-4f52-v64x',
    package: 'tar',
    path: 'sqlite3 > tar',
    reason: 'The fix lies only in tar 8, which is not taken because it is known to break existing behavior, and tar is reached through a development dependency only',
    removeWhen: 'tar publishes a release of the 7 line outside the affected range, or the project takes tar 8',
  },
]

export default IGNORED_ADVISORIES
