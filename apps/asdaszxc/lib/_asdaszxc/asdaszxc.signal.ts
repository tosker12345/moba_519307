
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class AsdaszxcInternal extends internal(srv.asdaszxc, () => ({})) {}

export class AsdaszxcEndpoint extends endpoint(srv.asdaszxc, () => ({})) {}
  