import * as argon2 from "argon2"

console.log(await argon2.hash("test"))

console.log(await argon2.hash("Moon"))
//  $argon2id$v=19$m=65536,t=3,p=4$+dVYZM/cL44Xo/MxUmmmeA$jjQp5lgoc7fCbs0PlHVTK08NGsMRWMxnUSSCSYHOiVM