// Node.js 25+ removed SlowBuffer, which a jsonwebtoken dependency still reads at load time.
const buffer = require("buffer");
if (!buffer.SlowBuffer) buffer.SlowBuffer = buffer.Buffer;
