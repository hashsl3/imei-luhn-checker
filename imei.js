(function (root) {
  "use strict";
  function clean(v){ return String(v||"").replace(/[\s-]/g,""); }
  function luhnSum(digits, doubleFirst){
    var sum=0;
    for(var i=0;i<digits.length;i++){
      var d=Number(digits[i]);
      var dbl = doubleFirst ? (i%2===0) : (i%2===1);
      if(dbl){ d*=2; if(d>9)d-=9; }
      sum+=d;
    }
    return sum;
  }
  function checkDigit(first14){
    var s=luhnSum(first14,false);
    return String((10-(s%10))%10);
  }
  function analyse(raw){
    var v=clean(raw);
    if(!/^\d+$/.test(v)) return {ok:false,error:"digits"};
    if(v.length===14){
      var cd=checkDigit(v);
      return {ok:true,complete:false,imei:v+cd,tac:v.slice(0,8),serial:v.slice(8,14),checkDigit:cd};
    }
    if(v.length!==15) return {ok:false,error:"length",length:v.length};
    var expected=checkDigit(v.slice(0,14));
    return {ok:expected===v[14],complete:true,imei:v,tac:v.slice(0,8),serial:v.slice(8,14),checkDigit:v[14],expectedCheckDigit:expected,corrected:v.slice(0,14)+expected};
  }
  var api={clean:clean,checkDigit:checkDigit,analyse:analyse};
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  root.ImeiTool=api;
})(typeof window!=="undefined"?window:this);
