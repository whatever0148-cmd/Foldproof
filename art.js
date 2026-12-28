'use strict';
// Original cut-paper shapes. All colour is applied later from binary masks.
function artwork(){
  const canvas=document.createElement('canvas');
  canvas.width=900; canvas.height=1120;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  const shape=(d,ink='black')=>{c.fillStyle=ink;c.fill(new Path2D(d))};
  const cut=d=>shape(d,'white');
  function circle(x,y,r,ink='black'){
    c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
  }
  function start(){c.fillStyle='white';c.fillRect(0,0,900,1120)}
  function read(){
    const rgba=c.getImageData(0,0,900,1120).data;
    return Uint8Array.from({length:900*1120},(_,i)=>rgba[4*i]<128?1:0);
  }
  start();
  circle(490,430,341);
  // Sunlight caught in the river.
  shape('M238 808L824 802L537 817L662 820L320 828L440 817Z M266 865L743 851L546 869L615 871L208 884Z M324 921L717 902L545 921L682 923L289 939Z M469 973L800 953L566 975Z');
  const sun=read();
  start();
  // Far shore, tidal flats and reflected light.
  c.save();
  c.beginPath();c.rect(49,50,802,964);c.clip();
  shape('M15 711L121 674L164 680L231 648L312 697L369 677L480 726L622 680L661 685L754 636L779 638L874 593V774L658 785L719 775L247 798L300 789L45 810Z');
  cut('M500 732L748 673L662 701L755 687L690 706Z M66 744L212 699L176 719L260 710Z M76 765L519 747L304 764Z M566 752L837 732L762 746Z');
  shape('M0 837L356 804L212 829L503 837L130 859L0 853Z M498 841L921 791V835L780 831Z M0 910L519 882L317 905L611 888L445 917L0 955Z M543 889L900 840V886L774 881L851 898L490 901Z M22 986L384 940L337 955L720 930L494 961L888 904L893 1045L0 1050Z');
  cut('M58 924L288 906L234 920Z M134 1006L511 974L345 1000Z M537 994L842 946L784 969Z');
  // Reeds and seed heads.
  function reed(x,y,s,angle){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
    shape('M-3 0Q-9 -167 0 -325Q-3 -177 5 0Z M-2 -110Q-37 -229 -101 -256Q-43 -204 -2 -82Z M0 -44Q7 -207 81 -283Q30 -189 0 -21Z M0 -298Q-26 -334 6 -414Q19 -352 0 -298Z M-2 -11Q-24 -134 -99 -140Q-51 -120 -2 0Z');
    c.restore();
  }
  reed(111,1030,1.05,-.13);reed(82,1040,.78,.34);reed(196,1042,.64,-.19);
  reed(788,1046,1.02,.09);reed(748,1036,.74,-.24);reed(861,1032,.66,-.18);
  c.restore();
  // Long trailing legs and splayed toes.
  shape('M440 523L145 625L54 619L116 633L46 659L128 644L76 683L160 641L467 551Z M372 567L195 689L124 718L173 713L136 746L206 709L198 730L222 698L402 582Z');
  // Far flight feathers.
  shape('M452 505Q331 303 354 98Q376 151 400 174L411 73Q431 145 448 170L475 65Q480 153 498 197L547 97L529 267L566 185Q564 318 512 479Z');
  cut('M418 228L453 392L431 345Z M486 221L482 377L467 320Z M510 353L536 264L520 343Z');
  // Cobalt primary wing, each blade drawn against the paper.
  shape('M523 509C470 438 449 326 325 227Q189 105 62 74Q141 164 214 214Q103 154 34 159Q103 229 216 278Q101 242 35 258Q127 328 235 353Q130 333 49 363Q148 407 258 412Q168 416 89 468Q212 483 286 462L162 537Q261 529 354 496L343 562Z');
  cut('M111 114Q259 186 366 316Q225 194 111 114Z M94 192Q205 238 331 346Q207 256 94 192Z M82 278Q203 306 334 377Q201 327 82 278Z M96 372Q237 371 323 415Q216 387 96 372Z M135 454Q246 415 349 442Q244 434 135 454Z');
  // White mantle, folded neck, crest and pointed bill.
  const body='M219 590Q300 524 349 449C381 404 446 404 511 474Q568 525 623 468C656 439 621 383 658 344Q686 310 742 336L874 310L748 368Q701 370 702 399C729 569 611 640 464 575L324 613L352 577Z';
  shape(body);
  cut('M284 566Q336 521 369 459Q409 410 490 482Q556 551 636 482Q668 451 660 394C650 346 700 324 738 349L706 360Q677 367 683 420C699 557 586 590 484 548L391 574L431 538Z');
  shape('M674 344Q643 304 546 322Q617 304 634 309L576 287Q677 290 705 331Z M644 379Q627 347 546 354Q610 327 673 359Z');
  shape('M318 504Q389 336 222 223Q438 334 463 475Q407 420 318 504Z');
  cut('M361 388Q377 382 425 439L380 425Z M293 543Q365 476 441 468L367 509Z');
  circle(709,347,9); circle(712,344,2.6,'white');
  cut('M756 350L844 321L766 353Z');
  // A small flock in the distance.
  shape('M650 106Q675 101 689 117Q695 95 731 83Q699 105 692 130Z M728 162Q747 161 761 172Q766 153 799 146Q776 156 763 183Z M777 89Q793 87 802 95Q809 84 825 82L802 104Z');
  const blue=read();
  // Preserve every paper cut in the silhouette rather than filling it with sun.
  c.save();
  shape(body);
  shape('M95 105L254 190L378 245L414 343L459 447L354 475L310 460L149 452L184 413L125 371L209 346L110 280L200 271L104 197L217 216Z');
  c.restore();
  const reserve=read();
  const red=sun.map((v,i)=>v&&!reserve[i]?1:0);
  // Vermilion eye and inset wing plumage.
  start();
  shape('M380 486Q440 444 507 521L453 501L468 523Z M499 532Q614 575 667 471Q645 555 559 556Z');
  circle(709,347,4);
  const accent=read();
  for(let i=0;i<red.length;i++) if(accent[i]){red[i]=1;blue[i]=0}
  return Mask.prepare(red,blue,900,1120,24);
}
