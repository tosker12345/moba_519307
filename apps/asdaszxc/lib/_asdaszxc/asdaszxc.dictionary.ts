
import { serviceDictionary } from "@akanjs/dictionary";

import type { AsdaszxcEndpoint } from "./asdaszxc.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<AsdaszxcEndpoint>((fn) => ({}))
  .translate({});
