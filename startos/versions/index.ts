import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v0_19_0_xbt_1 } from './v0_19_0_xbt_1'
import { v0_19_0_xbt_2 } from './v0_19_0_xbt_2'
import { v0_19_1_xbt_1 } from './v0_19_1_xbt_1'
import { v0_19_1_xbt_2 } from './v0_19_1_xbt_2'
import { v0_19_1_xbt_3 } from './v0_19_1_xbt_3'
import { v0_19_1_xbt_4 } from './v0_19_1_xbt_4'
import { v0_19_1_xbt_5 } from './v0_19_1_xbt_5'
import { v0_19_1_xbt_6 } from './v0_19_1_xbt_6'
import { v0_19_1_xbt_7 } from './v0_19_1_xbt_7'
import { v0_19_1_xbt_8 } from './v0_19_1_xbt_8'

export const versionGraph = VersionGraph.of({
  current,
  other: [
    v0_19_1_xbt_8,
    v0_19_1_xbt_7,
    v0_19_1_xbt_6,
    v0_19_1_xbt_5,
    v0_19_1_xbt_4,
    v0_19_1_xbt_3,
    v0_19_1_xbt_2,
    v0_19_1_xbt_1,
    v0_19_0_xbt_2,
    v0_19_0_xbt_1,
  ],
})
