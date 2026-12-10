/* v2.21 */
/* C22: audio ranges may hold several surahs as triples [s,from,to, s,from,to, ...] */
function auList(au){const l=[];for(let k=0;k+2<au.length;k+=3)for(let i=au[k+1];i<=au[k+2];i++)l.push([au[k],i]);return l}
