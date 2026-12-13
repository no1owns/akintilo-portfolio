import React from 'react';
export default function LinkArrow({direction='external',className='arrow link-arrow'}){
 const paths={external:'M5 19 19 5M8 5h11v11',left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7'};
 return <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><path d={paths[direction]||paths.external} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/></svg>;
}
