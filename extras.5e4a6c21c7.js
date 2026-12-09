/* qrcode-generator 1.4.4 — Kazuhiko Arase — MIT License */
var qrcode=function(){function i(t,r){function a(t,r){g=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(l=4*u+17),e(0,0),e(l-7,0),e(0,l-7),i(),o(),v(t,r),7<=u&&h(t),null==n&&(n=w(u,f,c)),d(n,r)}var u=t,f=y[r],g=null,l=0,n=null,c=[],s={},e=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||l<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||l<=r+n||(g[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},o=function(){for(var t=8;t<l-8;t+=1)null==g[t][6]&&(g[t][6]=t%2==0);for(var r=8;r<l-8;r+=1)null==g[6][r]&&(g[6][r]=r%2==0)},i=function(){for(var t=B.getPatternPosition(u),r=0;r<t.length;r+=1)for(var e=0;e<t.length;e+=1){var n=t[r],o=t[e];if(null==g[n][o])for(var i=-2;i<=2;i+=1)for(var a=-2;a<=2;a+=1)g[n+i][o+a]=-2==i||2==i||-2==a||2==a||0==i&&0==a}},h=function(t){for(var r=B.getBCHTypeNumber(u),e=0;e<18;e+=1){var n=!t&&1==(r>>e&1);g[Math.floor(e/3)][e%3+l-8-3]=n}for(e=0;e<18;e+=1){n=!t&&1==(r>>e&1);g[e%3+l-8-3][Math.floor(e/3)]=n}},v=function(t,r){for(var e=f<<3|r,n=B.getBCHTypeInfo(e),o=0;o<15;o+=1){var i=!t&&1==(n>>o&1);o<6?g[o][8]=i:o<8?g[o+1][8]=i:g[l-15+o][8]=i}for(o=0;o<15;o+=1){i=!t&&1==(n>>o&1);o<8?g[8][l-o-1]=i:o<9?g[8][15-o-1+1]=i:g[8][15-o-1]=i}g[l-8][8]=!t},d=function(t,r){for(var e=-1,n=l-1,o=7,i=0,a=B.getMaskFunction(r),u=l-1;0<u;u-=2)for(6==u&&(u-=1);;){for(var f=0;f<2;f+=1)if(null==g[n][u-f]){var c=!1;i<t.length&&(c=1==(t[i]>>>o&1)),a(n,u-f)&&(c=!c),g[n][u-f]=c,-1==(o-=1)&&(i+=1,o=7)}if((n+=e)<0||l<=n){n-=e,e=-e;break}}},w=function(t,r,e){for(var n=b.getRSBlocks(t,r),o=M(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=C(i[u],l.getLength()-1).mod(l);a[u]=new Array(l.getLength()-1);for(g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=0<=s?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};s.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=x(t);break;case"Alphanumeric":e=m(t);break;case"Byte":e=L(t);break;case"Kanji":e=D(t);break;default:throw"mode:"+r}c.push(e),n=null},s.isDark=function(t,r){if(t<0||l<=t||r<0||l<=r)throw t+","+r;return g[t][r]},s.getModuleCount=function(){return l},s.make=function(){if(u<1){for(var t=1;t<40;t++){for(var r=b.getRSBlocks(t,f),e=M(),n=0;n<c.length;n++){var o=c[n];e.put(o.getMode(),4),e.put(o.getLength(),B.getLengthInBits(o.getMode(),t)),o.write(e)}var i=0;for(n=0;n<r.length;n++)i+=r[n].dataCount;if(e.getLengthInBits()<=8*i)break}u=t}a(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){a(!0,e);var n=B.getLostPoint(s);(0==e||n<t)&&(t=n,r=e)}return r}())},s.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<s.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<s.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=s.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},s.createSvgTag=function(t,r,e,n){var o={};"object"==typeof t&&(t=(o=t).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,f,c=s.getModuleCount()*t+2*r,g="";for(f="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",g+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',g+=o.scalable?"":' width="'+c+'px" height="'+c+'px"',g+=' viewBox="0 0 '+c+" "+c+'" ',g+=' preserveAspectRatio="xMinYMin meet"',g+=n.text||e.text?' role="img" aria-labelledby="'+p([n.id,e.id].join(" ").trim())+'"':"",g+=">",g+=n.text?'<title id="'+p(n.id)+'">'+p(n.text)+"</title>":"",g+=e.text?'<description id="'+p(e.id)+'">'+p(e.text)+"</description>":"",g+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',g+='<path d="',a=0;a<s.getModuleCount();a+=1)for(u=a*t+r,i=0;i<s.getModuleCount();i+=1)s.isDark(a,i)&&(g+="M"+(i*t+r)+","+u+f);return g+='" stroke="transparent" fill="black"/>',g+="</svg>"},s.createDataURL=function(o,t){o=o||2,t=void 0===t?4*o:t;var r=s.getModuleCount()*o+2*t,i=t,a=r-t;return I(r,r,function(t,r){if(i<=t&&t<a&&i<=r&&r<a){var e=Math.floor((t-i)/o),n=Math.floor((r-i)/o);return s.isDark(n,e)?0:1}return 1})},s.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=s.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=s.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=p(e),o+='"'),o+="/>"};var p=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return s.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*s.getModuleCount()+2*t,u=t,f=a-t,c={"██":"█","█ ":"▀"," █":"▄","  ":" "},g={"██":"▀","█ ":"▀"," █":" ","  ":" "},l="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<f&&u<=r&&r<f&&s.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<f&&u<=r+1&&r+1<f&&s.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",l+=t<1&&f<=r+1?g[i]:c[i];l+="\n"}return a%2&&0<t?l.substring(0,l.length-a-1)+Array(1+a).join("▀"):l.substring(0,l.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=s.getModuleCount()*t+2*r,u=r,f=a-r,c=Array(t+1).join("██"),g=Array(t+1).join("  "),l="",h="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),h="",n=0;n<a;n+=1)i=1,u<=n&&n<f&&u<=e&&e<f&&s.isDark(o,Math.floor((n-u)/t))&&(i=0),h+=i?c:g;for(o=0;o<t;o+=1)l+=h+"\n"}return l.substring(0,l.length-1)},s.renderTo2dContext=function(t,r){r=r||2;for(var e=s.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=s.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},s}i.stringToBytes=(i.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,i.createStringToBytes=function(u,f){var i=function(){function t(){var t=r.read();if(-1==t)throw"eof";return t}for(var r=S(u),e=0,n={};;){var o=r.read();if(-1==o)break;var i=t(),a=t()<<8|t();n[String.fromCharCode(o<<8|i)]=a,e+=1}if(e!=f)throw e+" != "+f;return n}(),a="?".charCodeAt(0);return function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);if(n<128)r.push(n);else{var o=i[t.charAt(e)];"number"==typeof o?(255&o)==o?r.push(o):(r.push(o>>>8),r.push(255&o)):r.push(a)}}return r}};var r,t,a=1,u=2,o=4,f=8,y={L:1,M:0,Q:3,H:2},e=0,n=1,c=2,g=3,l=4,h=5,s=6,v=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],(t={}).getBCHTypeInfo=function(t){for(var r=t<<10;0<=d(r)-d(1335);)r^=1335<<d(r)-d(1335);return 21522^(t<<10|r)},t.getBCHTypeNumber=function(t){for(var r=t<<12;0<=d(r)-d(7973);)r^=7973<<d(r)-d(7973);return t<<12|r},t.getPatternPosition=function(t){return r[t-1]},t.getMaskFunction=function(t){switch(t){case e:return function(t,r){return(t+r)%2==0};case n:return function(t,r){return t%2==0};case c:return function(t,r){return r%3==0};case g:return function(t,r){return(t+r)%3==0};case l:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case h:return function(t,r){return t*r%2+t*r%3==0};case s:return function(t,r){return(t*r%2+t*r%3)%2==0};case v:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},t.getErrorCorrectPolynomial=function(t){for(var r=C([1],0),e=0;e<t;e+=1)r=r.multiply(C([1,w.gexp(e)],0));return r},t.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case o:case f:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case o:return 16;case f:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case o:return 16;case f:return 12;default:throw"mode:"+t}}},t.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);5<i&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},t);function d(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r}var w=function(){for(var r=new Array(256),e=new Array(256),t=0;t<8;t+=1)r[t]=1<<t;for(t=8;t<256;t+=1)r[t]=r[t-4]^r[t-5]^r[t-6]^r[t-8];for(t=0;t<255;t+=1)e[r[t]]=t;var n={glog:function(t){if(t<1)throw"glog("+t+")";return e[t]},gexp:function(t){for(;t<0;)t+=255;for(;256<=t;)t-=255;return r[t]}};return n}();function C(n,o){if(void 0===n.length)throw n.length+"/"+o;var r=function(){for(var t=0;t<n.length&&0==n[t];)t+=1;for(var r=new Array(n.length-t+o),e=0;e<n.length-t;e+=1)r[e]=n[e+t];return r}(),i={getAt:function(t){return r[t]},getLength:function(){return r.length},multiply:function(t){for(var r=new Array(i.getLength()+t.getLength()-1),e=0;e<i.getLength();e+=1)for(var n=0;n<t.getLength();n+=1)r[e+n]^=w.gexp(w.glog(i.getAt(e))+w.glog(t.getAt(n)));return C(r,0)},mod:function(t){if(i.getLength()-t.getLength()<0)return i;for(var r=w.glog(i.getAt(0))-w.glog(t.getAt(0)),e=new Array(i.getLength()),n=0;n<i.getLength();n+=1)e[n]=i.getAt(n);for(n=0;n<t.getLength();n+=1)e[n]^=w.gexp(w.glog(t.getAt(n))+r);return C(e,0).mod(t)}};return i}function p(){var e=[],o={writeByte:function(t){e.push(255&t)},writeShort:function(t){o.writeByte(t),o.writeByte(t>>>8)},writeBytes:function(t,r,e){r=r||0,e=e||t.length;for(var n=0;n<e;n+=1)o.writeByte(t[n+r])},writeString:function(t){for(var r=0;r<t.length;r+=1)o.writeByte(t.charCodeAt(r))},toByteArray:function(){return e},toString:function(){var t="";t+="[";for(var r=0;r<e.length;r+=1)0<r&&(t+=","),t+=e[r];return t+="]"}};return o}var k,A,b=(k=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],(A={}).getRSBlocks=function(t,r){var e=function(t,r){switch(r){case y.L:return k[4*(t-1)+0];case y.M:return k[4*(t-1)+1];case y.Q:return k[4*(t-1)+2];case y.H:return k[4*(t-1)+3];default:return}}(t,r);if(void 0===e)throw"bad rs block @ typeNumber:"+t+"/errorCorrectionLevel:"+r;for(var n,o,i=e.length/3,a=[],u=0;u<i;u+=1)for(var f=e[3*u+0],c=e[3*u+1],g=e[3*u+2],l=0;l<f;l+=1)a.push((n=g,o=void 0,(o={}).totalCount=c,o.dataCount=n,o));return a},A),M=function(){var e=[],n=0,o={getBuffer:function(){return e},getAt:function(t){var r=Math.floor(t/8);return 1==(e[r]>>>7-t%8&1)},put:function(t,r){for(var e=0;e<r;e+=1)o.putBit(1==(t>>>r-e-1&1))},getLengthInBits:function(){return n},putBit:function(t){var r=Math.floor(n/8);e.length<=r&&e.push(0),t&&(e[r]|=128>>>n%8),n+=1}};return o},x=function(t){var r=a,n=t,e={getMode:function(){return r},getLength:function(t){return n.length},write:function(t){for(var r=n,e=0;e+2<r.length;)t.put(o(r.substring(e,e+3)),10),e+=3;e<r.length&&(r.length-e==1?t.put(o(r.substring(e,e+1)),4):r.length-e==2&&t.put(o(r.substring(e,e+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return e},m=function(t){var r=u,n=t,e={getMode:function(){return r},getLength:function(t){return n.length},write:function(t){for(var r=n,e=0;e+1<r.length;)t.put(45*o(r.charAt(e))+o(r.charAt(e+1)),11),e+=2;e<r.length&&t.put(o(r.charAt(e)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return e},L=function(t){var r=o,e=i.stringToBytes(t),n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=0;r<e.length;r+=1)t.put(e[r],8)}};return n},D=function(t){var r=f,e=i.stringToBytesFuncs.SJIS;if(!e)throw"sjis not supported.";!function(){var t=e("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=e(t),n={getMode:function(){return r},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return n},S=function(t){var e=t,n=0,o=0,i=0,r={read:function(){for(;i<8;){if(n>=e.length){if(0==i)return-1;throw"unexpected end of file./"+i}var t=e.charAt(n);if(n+=1,"="==t)return i=0,-1;t.match(/^\s$/)||(o=o<<6|a(t.charCodeAt(0)),i+=6)}var r=o>>>i-8&255;return i-=8,r}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return r},I=function(t,r,e){for(var n=function(t,r){var n=t,o=r,l=new Array(t*r),e={setPixel:function(t,r,e){l[r*n+t]=e},write:function(t){t.writeString("GIF87a"),t.writeShort(n),t.writeShort(o),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(n),t.writeShort(o),t.writeByte(0);var r=i(2);t.writeByte(2);for(var e=0;255<r.length-e;)t.writeByte(255),t.writeBytes(r,e,255),e+=255;t.writeByte(r.length-e),t.writeBytes(r,e,r.length-e),t.writeByte(0),t.writeString(";")}},i=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,o=h(),i=0;i<r;i+=1)o.add(String.fromCharCode(i));o.add(String.fromCharCode(r)),o.add(String.fromCharCode(e));var a=p(),u=function(t){var e=t,n=0,o=0,r={write:function(t,r){if(t>>>r!=0)throw"length over";for(;8<=n+r;)e.writeByte(255&(t<<n|o)),r-=8-n,t>>>=8-n,n=o=0;o|=t<<n,n+=r},flush:function(){0<n&&e.writeByte(o)}};return r}(a);u.write(r,n);var f=0,c=String.fromCharCode(l[f]);for(f+=1;f<l.length;){var g=String.fromCharCode(l[f]);f+=1,o.contains(c+g)?c+=g:(u.write(o.indexOf(c),n),o.size()<4095&&(o.size()==1<<n&&(n+=1),o.add(c+g)),c=g)}return u.write(o.indexOf(c),n),u.write(e,n),u.flush(),a.toByteArray()},h=function(){var r={},e=0,n={add:function(t){if(n.contains(t))throw"dup key:"+t;r[t]=e,e+=1},size:function(){return e},indexOf:function(t){return r[t]},contains:function(t){return void 0!==r[t]}};return n};return e}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=p();n.write(a);for(var u=function(){function e(t){a+=String.fromCharCode(r(63&t))}var n=0,o=0,i=0,a="",t={},r=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return t.writeByte=function(t){for(n=n<<8|255&t,o+=8,i+=1;6<=o;)e(n>>>o-6),o-=6},t.flush=function(){if(0<o&&(e(n<<6-o),o=n=0),i%3!=0)for(var t=3-i%3,r=0;r<t;r+=1)a+="="},t.toString=function(){return a},t}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return i}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||57344<=n?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
/* السجلات المدرسية — extras */
/* السجلات المدرسية — extras
   1) رمز QR في ملفات PDF للسجلات      2) شجرة إنجاز المدرسة
   3) الإدخال بالصوت                    4) دمج نسختين احتياطيتين
   5) العرض التقديمي لملف الزيارة الإشرافية
   Reads the app's state through window.__SR.get(name) (added by tools/build-extras.py). */
(function () {
  "use strict";
  var SR = function (n) { try { return window.__SR && window.__SR.get(n); } catch (e) { return undefined; } };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var opt = function (k, d) { try { var v = localStorage.getItem("sr-x-" + k); return v == null ? d : v; } catch (e) { return d; } };
  var setOpt = function (k, v) { try { localStorage.setItem("sr-x-" + k, v); } catch (e) {} };
  var toast = function (m) { var z = SR("z"); if (typeof z === "function") z(m); };
  var pct = function (d, t) { return t ? Math.round(d / t * 100) : 0; };
  var short = function (s) { return String(s || "").replace(/^معيار\s+/, ""); };

  /* ---------- 0) Unified line icons instead of emoji ----------
     sr-icons.woff (tools/build-icons.py) draws the site's emoji as Phosphor line icons. It is added
     as extra faces of the site's own font families, limited to the emoji code points, so every
     place that uses those fonts picks the icons up without any change to text or code.
     font-variant-emoji:text asks the browser not to force colour emoji; VS16 (U+FE0F), which
     still forces colour, is removed from displayed text after mapped emoji. */
  var ICON_FONT = "sr-icons.e4ce3a9d69.woff", ICON_RANGE = "U+200D,U+2139,U+23EE,U+23F0,U+23F1,U+23F3,U+25A6,U+2600,U+260E,U+2611,U+2696,U+2699,U+26A0,U+26A1,U+26BD,U+26FA,U+2705,U+2709,U+270B,U+270D,U+270F,U+2728,U+2753,U+2757,U+2795,U+2B07,U+2B50,U+FE0F,U+1F308,U+1F30D,U+1F319,U+1F31F,U+1F32A,U+1F331,U+1F333,U+1F337,U+1F33F,U+1F34E,U+1F34F,U+1F361,U+1F373,U+1F388,U+1F389,U+1F392,U+1F393,U+1F399,U+1F39F,U+1F3A1,U+1F3A4,U+1F3A8,U+1F3A9,U+1F3AB,U+1F3AD,U+1F3AF,U+1F3B2,U+1F3B5,U+1F3C5,U+1F3C6,U+1F3D6,U+1F3E0,U+1F3E5,U+1F3EB,U+1F3F0,U+1F411,U+1F440,U+1F441,U+1F442,U+1F44B,U+1F44D,U+1F44F,U+1F464,U+1F465,U+1F466,U+1F468,U+1F46A,U+1F476,U+1F48A,U+1F490,U+1F4A1,U+1F4A4,U+1F4A7,U+1F4AC,U+1F4AD,U+1F4BB,U+1F4BC,U+1F4BE,U+1F4C1,U+1F4C2,U+1F4C3,U+1F4C4,U+1F4C5,U+1F4C6,U+1F4C8,U+1F4C9,U+1F4CA,U+1F4CB,U+1F4CC,U+1F4CD,U+1F4CE,U+1F4CF,U+1F4D5,U+1F4D6,U+1F4D8,U+1F4DA,U+1F4DC,U+1F4DD,U+1F4DE,U+1F4E2,U+1F4E3,U+1F4E4,U+1F4E5,U+1F4E6,U+1F4E8,U+1F4EE,U+1F4F1,U+1F4F2,U+1F4F5,U+1F4F7,U+1F4F8,U+1F500,U+1F501,U+1F504,U+1F50A,U+1F50D,U+1F50E,U+1F511,U+1F512,U+1F514,U+1F516,U+1F517,U+1F522,U+1F525,U+1F52C,U+1F552,U+1F553,U+1F558,U+1F5A5,U+1F5A8,U+1F5BC,U+1F5C2,U+1F5D1,U+1F5D3,U+1F5E3,U+1F5FA,U+1F60A,U+1F634,U+1F64B,U+1F64C,U+1F64F,U+1F680,U+1F689,U+1F68C,U+1F6A6,U+1F6A8,U+1F6A9,U+1F6AA,U+1F6AB,U+1F6AD,U+1F6B6,U+1F6E0,U+1F914,U+1F91D,U+1F927,U+1F932,U+1F96A,U+1F9B7,U+1F9D1,U+1F9D2,U+1F9E0,U+1F9E9,U+1F9EA,U+1F9ED,U+1F9F0,U+1F9F9,U+1F9FE,U+1FA79,U+1FA7A,U+1FA91,U+1FAAA", ICON_CHARS = "\\u{2139}\\u{23EE}\\u{23F0}\\u{23F1}\\u{23F3}\\u{25A6}\\u{2600}\\u{260E}\\u{2611}\\u{2696}\\u{2699}\\u{26A0}\\u{26A1}\\u{26BD}\\u{26FA}\\u{2705}\\u{2709}\\u{270B}\\u{270D}\\u{270F}\\u{2728}\\u{2753}\\u{2757}\\u{2795}\\u{2B07}\\u{2B50}\\u{1F308}\\u{1F30D}\\u{1F319}\\u{1F31F}\\u{1F32A}\\u{1F331}\\u{1F333}\\u{1F337}\\u{1F33F}\\u{1F34E}\\u{1F34F}\\u{1F361}\\u{1F373}\\u{1F388}\\u{1F389}\\u{1F392}\\u{1F393}\\u{1F399}\\u{1F39F}\\u{1F3A1}\\u{1F3A4}\\u{1F3A8}\\u{1F3A9}\\u{1F3AB}\\u{1F3AD}\\u{1F3AF}\\u{1F3B2}\\u{1F3B5}\\u{1F3C5}\\u{1F3C6}\\u{1F3D6}\\u{1F3E0}\\u{1F3E5}\\u{1F3EB}\\u{1F3F0}\\u{1F411}\\u{1F440}\\u{1F441}\\u{1F442}\\u{1F44B}\\u{1F44D}\\u{1F44F}\\u{1F464}\\u{1F465}\\u{1F46A}\\u{1F476}\\u{1F48A}\\u{1F490}\\u{1F4A1}\\u{1F4A4}\\u{1F4A7}\\u{1F4AC}\\u{1F4AD}\\u{1F4BB}\\u{1F4BC}\\u{1F4BE}\\u{1F4C1}\\u{1F4C2}\\u{1F4C3}\\u{1F4C4}\\u{1F4C5}\\u{1F4C6}\\u{1F4C8}\\u{1F4C9}\\u{1F4CA}\\u{1F4CB}\\u{1F4CC}\\u{1F4CD}\\u{1F4CE}\\u{1F4CF}\\u{1F4D5}\\u{1F4D6}\\u{1F4D8}\\u{1F4DA}\\u{1F4DC}\\u{1F4DD}\\u{1F4DE}\\u{1F4E2}\\u{1F4E3}\\u{1F4E4}\\u{1F4E5}\\u{1F4E6}\\u{1F4E8}\\u{1F4EE}\\u{1F4F1}\\u{1F4F2}\\u{1F4F5}\\u{1F4F7}\\u{1F4F8}\\u{1F500}\\u{1F501}\\u{1F504}\\u{1F50A}\\u{1F50D}\\u{1F50E}\\u{1F511}\\u{1F512}\\u{1F514}\\u{1F516}\\u{1F517}\\u{1F522}\\u{1F525}\\u{1F52C}\\u{1F552}\\u{1F553}\\u{1F558}\\u{1F5A5}\\u{1F5A8}\\u{1F5BC}\\u{1F5C2}\\u{1F5D1}\\u{1F5D3}\\u{1F5E3}\\u{1F5FA}\\u{1F60A}\\u{1F634}\\u{1F64B}\\u{1F64C}\\u{1F64F}\\u{1F680}\\u{1F689}\\u{1F68C}\\u{1F6A6}\\u{1F6A8}\\u{1F6A9}\\u{1F6AA}\\u{1F6AB}\\u{1F6AD}\\u{1F6B6}\\u{1F6E0}\\u{1F914}\\u{1F91D}\\u{1F927}\\u{1F932}\\u{1F96A}\\u{1F9B7}\\u{1F9D2}\\u{1F9E0}\\u{1F9E9}\\u{1F9EA}\\u{1F9ED}\\u{1F9F0}\\u{1F9F9}\\u{1F9FE}\\u{1FA79}\\u{1FA7A}\\u{1FA91}\\u{1FAAA}";
  if (opt("icons", "1") === "1" && ICON_FONT.indexOf("__") !== 0) {
    var fontCss = document.createElement("style");
    fontCss.id = "srxIcons";
    fontCss.textContent = ["IBM Plex Sans Arabic", "MoeFont"].map(function (fam) {
      return '@font-face{font-family:"' + fam + '";src:url(' + ICON_FONT + ') format("woff");font-weight:100 900;font-style:normal;font-display:block;unicode-range:' + ICON_RANGE + "}";
    }).join("\n") + "\nhtml{font-variant-emoji:text}";
    document.head.appendChild(fontCss);
    var vsRe = new RegExp("([" + ICON_CHARS + "])\\uFE0F", "gu");
    var skip = function (n) { var p = n.parentElement; return !p || p.closest("textarea,input,[contenteditable],script,style"); };
    var fixText = function (n) { if (n.nodeValue.indexOf("️") >= 0 && !skip(n)) { var v = n.nodeValue.replace(vsRe, "$1"); if (v !== n.nodeValue) n.nodeValue = v; } };
    var fixTree = function (root) {
      if (root.nodeType === 3) return fixText(root);
      if (root.nodeType !== 1) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) fixText(t);
    };
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") fixText(m.target);
        else m.addedNodes.forEach(fixTree);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    if (document.body) fixTree(document.body);
    document.title = document.title.replace(vsRe, "$1");
  }

  /* ---------- data ---------- */
  function stats() {
    var GA = SR("GA") || [], st = SR("st") || [], doneOf = SR("_t") || function () { return 0; };
    var B = SR("B") || { settings: {}, committees: {}, staff: [] };
    var stds = st.map(function (name) {
      var recs = GA.filter(function (r) { return r.std === name; }).map(function (r) {
        return { id: r.id, title: r.title, total: r.pages.length, done: doneOf(r) };
      });
      var total = recs.reduce(function (a, r) { return a + r.total; }, 0);
      var done = recs.reduce(function (a, r) { return a + r.done; }, 0);
      return { name: name, recs: recs, total: total, done: done };
    });
    var total = stds.reduce(function (a, s) { return a + s.total; }, 0);
    var done = stds.reduce(function (a, s) { return a + s.done; }, 0);
    var Ft = SR("Ft") || {};
    var committees = Object.keys(B.committees || {}).map(function (k) {
      var c = B.committees[k] || {}, members = (c.members || []).filter(function (m) { return m && m.name; });
      return { name: c.name || (Ft[k] && Ft[k].name) || k, members: members.length };
    }).filter(function (c) { return c.members; });
    var ev = 0; try { var I = SR("I"); ev = ((I && I("evidence", { items: [] }).items) || []).length; } catch (e) {}
    return {
      s: B.settings || {}, stds: stds, total: total, done: done,
      recsDone: stds.reduce(function (a, s) { return a + s.recs.filter(function (r) { return r.total && r.done >= r.total; }).length; }, 0),
      recs: stds.reduce(function (a, s) { return a + s.recs.length; }, 0),
      committees: committees, staff: (B.staff || []).filter(function (x) { return x && (x.name || x.n); }).length, evidence: ev
    };
  }

  /* ---------- shared UI ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".srx-ov{position:fixed;inset:0;z-index:9000;background:#0b1f1dcc;display:flex;align-items:center;justify-content:center;padding:16px}",
    ".srx-box{background:var(--sheet,#fff);color:var(--ink,#14211f);border-radius:18px;max-width:720px;width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:22px;box-shadow:0 20px 60px #0006}",
    ".srx-box h2{margin:0 0 6px;font-size:20px}.srx-box p.srx-sub{margin:0 0 14px;opacity:.75;font-size:14px;line-height:1.7}",
    ".srx-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".srx-favbtn.on{background:var(--hi);border-color:#e7c76a;color:#5b4520}",
    ".srx-task{background:var(--auto-bg);border:1px solid #cfe5e0;border-radius:16px;padding:12px 14px;margin:10px 0 16px}.srx-task h2{font-size:16px;margin:0 0 8px;color:var(--brand)}.srx-task div{display:flex;flex-wrap:wrap;gap:8px}.srx-task a{background:var(--sheet);border:1px solid var(--rule-soft);border-radius:999px;padding:6px 14px;color:var(--ink);text-decoration:none;font-weight:600}.srx-task a:hover{border-color:var(--brand)}.srx-favlist{list-style:none;margin:0 0 6px;padding:0}.srx-favlist a{display:block;padding:10px 8px;border-bottom:1px solid var(--rule-soft);color:var(--ink);text-decoration:none}",
    "@media print{.srx-task,.srx-favbtn{display:none!important}}",
    ".srx-licbar{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:7px 14px;background:#f4efe3;color:#5b4520;font-size:14px;border-bottom:1px solid #e6dcc4}.srx-licbar button{font:inherit;font-size:13px;border:1px solid #a0712b;background:#fff;color:#7a5418;border-radius:999px;padding:3px 14px;cursor:pointer}.srx-licbar.is-locked{background:#fbeae6;color:#7d2f22;border-color:#efc9c0}.srx-licbar.is-locked button{background:#0E5C55;border-color:#0E5C55;color:#fff}",
    "@media print{body.srx-locked>*{display:none!important}body.srx-locked:before{content:'البرنامج للاطلاع فقط حتى تفعيل الاشتراك';display:block;padding:40px;font-size:20px;text-align:center}}",
    ".srx-steps{margin:0 0 12px;padding-inline-start:22px;line-height:1.9;font-size:15px}.srx-steps li{margin-bottom:4px}a.srx-btn{text-decoration:none;display:inline-flex;align-items:center}",
    ".srx-btn{font:inherit;font-weight:700;border-radius:10px;padding:10px 16px;border:1px solid var(--rule,#d5ddd9);background:var(--sheet,#fff);color:inherit;cursor:pointer}",
    ".srx-btn.pri{background:#0e5c55;border-color:#0e5c55;color:#fff}.srx-btn:disabled{opacity:.5;cursor:default}",
    ".srx-file{display:block;border:1.5px dashed var(--rule,#c9d3cf);border-radius:12px;padding:12px;margin-top:10px;font-size:14px}",
    ".srx-file b{display:block;margin-bottom:6px}.srx-file small{display:block;margin-top:6px;opacity:.75}",
    ".srx-sum{margin-top:12px;font-size:14px;line-height:1.9;background:var(--auto-bg,#f2f6f4);border-radius:10px;padding:10px 14px}",
    ".srx-sw{display:flex!important;align-items:center;gap:6px;margin-top:6px;font-size:13px;font-weight:700;color:#0e5c55}",
    ".srx-tree svg{width:100%;height:auto;display:block}",
    /* voice */
    "#srxMic{position:fixed;z-index:8500;inset-inline-start:16px;bottom:84px;width:52px;height:52px;border-radius:50%;border:0;background:#0e5c55;color:#fff;font-size:22px;box-shadow:0 6px 18px #0004;cursor:pointer;display:none;align-items:center;justify-content:center}",
    "#srxMic.on{display:flex}#srxMic.rec{background:#c0392b;animation:srxp 1.2s infinite}",
    "@keyframes srxp{0%{box-shadow:0 0 0 0 #c0392b88}70%{box-shadow:0 0 0 14px #c0392b00}100%{box-shadow:0 0 0 0 #c0392b00}}",
    "@media (prefers-reduced-motion:reduce){#srxMic.rec{animation:none}}",
    /* presentation */
    ".srx-pres{position:fixed;inset:0;z-index:9500;background:#0e3b37;color:#fff;display:flex;flex-direction:column;font-family:inherit}",
    ".srx-slide{flex:1;display:none;flex-direction:column;align-items:center;justify-content:safe center;text-align:center;padding:32px 24px;overflow:auto}",
    ".srx-slide.on{display:flex}.srx-slide h1{font-size:clamp(26px,4.5vw,52px);margin:0 0 12px}.srx-slide h2{font-size:clamp(20px,3vw,34px);margin:0 0 18px;color:#f2b53a}",
    ".srx-slide .big{font-size:clamp(64px,14vw,160px);font-weight:700;line-height:1;color:#f2b53a}.srx-slide .lead{font-size:clamp(15px,2vw,22px);opacity:.9;line-height:1.8}",
    ".srx-slide img.logo{max-width:140px;max-height:140px;background:#fff;border-radius:16px;padding:10px;margin-bottom:18px}",
    ".srx-bars{width:min(900px,100%);display:grid;gap:10px;text-align:start}",
    ".srx-bars div{display:grid;grid-template-columns:minmax(120px,1.3fr) 3fr 56px;gap:10px;align-items:center;font-size:clamp(13px,1.6vw,18px)}",
    ".srx-bars i{display:block;height:14px;border-radius:8px;background:#ffffff26;overflow:hidden}.srx-bars i b{display:block;height:100%;background:#f2b53a;border-radius:8px}",
    ".srx-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;width:min(900px,100%)}",
    ".srx-kpis div{background:#ffffff14;border-radius:16px;padding:18px}.srx-kpis b{display:block;font-size:clamp(30px,5vw,54px);color:#f2b53a}",
    ".srx-clist{columns:2 220px;width:min(900px,100%);text-align:start;font-size:clamp(13px,1.6vw,18px);line-height:2}",
    ".srx-pres .srx-tree{width:auto;max-width:100%;background:#fff;border-radius:18px;padding:8px}",
    ".srx-pres .srx-tree svg{height:calc(100vh - 190px);max-height:660px;min-height:260px;width:auto;max-width:100%}",
    ".srx-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#0a2e2b}",
    ".srx-nav button{font:inherit;font-weight:700;background:#ffffff1f;color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer;white-space:nowrap}",
    "@media (max-width:480px){.srx-nav{gap:6px;padding-inline:10px}.srx-nav button{padding:9px 10px;font-size:14px}.srx-dots i{width:6px;height:6px}}",
    ".srx-dots{display:flex;gap:6px}.srx-dots i{width:8px;height:8px;border-radius:50%;background:#ffffff40}.srx-dots i.on{background:#f2b53a}"
  ].join("\n");
  document.head.appendChild(css);

  function modal(html) {
    var ov = document.createElement("div");
    ov.className = "srx-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<div class="srx-box">' + html + "</div>";
    /* On phones, a page wider than the screen (e.g. the attendance table) widens the layout
       viewport and pushes a fixed overlay off-screen; clip sideways overflow while open. */
    var H = document.documentElement, oldX = [H.style.overflowX, document.body.style.overflowX];
    H.style.overflowX = document.body.style.overflowX = "hidden";
    var close = function () {
      ov.remove(); document.removeEventListener("keydown", onKey);
      H.style.overflowX = oldX[0]; document.body.style.overflowX = oldX[1];
    };
    var onKey = function (e) { if (e.key === "Escape") close(); };
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    var f = ov.querySelector("button,input"); if (f) f.focus();
    return { el: ov, close: close };
  }
  function saveFile(name, blob, ext) {
    var Ht = SR("Ht");
    if (typeof Ht === "function") return Ht(name, blob, ext);
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* Public address of the site. Inside the desktop app (app://) links and QR codes still point to the web site. */
  var PUBLIC_SITE = "https://victorysaudi0-svg.github.io/school-sejelat/";
  function siteBase() { return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : PUBLIC_SITE; }

  /* ---------- 1) QR code on PDFs ---------- */
  function pageUrl() {
    var h = location.hash || "";
    if (!/^#r-[\w-]+/.test(h)) return "";
    return siteBase() + h.match(/^#r-[\w-]+/)[0];
  }
  function qrSrc(url) { var q = window.qrcode(0, "M"); q.addData(url); q.make(); return q.createDataURL(8, 0); }
  function qrBlock(url) {
    return '<div class="srx-qr" style="position:absolute;left:11.5mm;top:14.5mm;display:flex;align-items:center;gap:2mm;direction:ltr;z-index:5">' +
      '<img src="' + qrSrc(url) + '" alt="" style="display:block;width:13mm;height:13mm;image-rendering:pixelated">' +
      '<span dir="rtl" style="text-align:right;font:500 6.5pt/1.4 \'IBM Plex Sans Arabic\',sans-serif;color:#666">امسح الرمز<br>لفتح السجل</span></div>';
  }
  /* Ks(): called with the laid-out A4 page elements, before each is captured into the PDF. */
  window.__srPages = function (pages) {
    if (opt("qr", "1") !== "1") return;
    var url = pageUrl(); if (!url) return;
    var html = qrBlock(url);
    pages.forEach(function (pg) {
      if (getComputedStyle(pg).position === "static") pg.style.position = "relative";
      pg.insertAdjacentHTML("beforeend", html);
    });
  };
  /* Ht(…,"html"): full HTML documents (certificates, letters…) — only record pages get a QR. */
  window.__srPrint = function (name, data) {
    if (opt("qr", "1") !== "1" || typeof data !== "string") return data;
    var url = pageUrl(); if (!url) return data;
    var block = qrBlock(url);
    var withBlocks = data.replace(/(<(div|section)\b[^>]*\bclass="(?:pg|p|c)(?:\s[^"]*)?"[^>]*>)/g, "$1" + block);
    if (withBlocks === data) return data;
    var style = "<style>.pg,.p,.c{position:relative}</style>";
    return /<\/head>/i.test(withBlocks) ? withBlocks.replace(/<\/head>/i, style + "</head>") : style + withBlocks;
  };

  /* ---------- 2) Achievement tree ---------- */
  function treeSvg(S) {
    var W = 800, H = 690, cx = W / 2, base = 640, top = 175;
    var out = [], leaves = [], labels = [], canopy = [], branches = [];
    var halo = ' stroke="#f6faf7" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';
    var stds = S.stds.filter(function (s) { return s.recs.length; }), n = stds.length;
    stds.forEach(function (sd, i) {
      var side = i % 2 ? 1 : -1;
      var y0 = base - 120 - (base - 120 - top - 10) * (i / Math.max(1, n - 1));
      var len = 175 + 80 * Math.sin(Math.PI * (i + 0.5) / n);
      var x1 = cx + side * len, y1 = y0 - 70;
      var mx = cx + side * len * 0.5, my = y0 - 8;
      branches.push('<path d="M' + cx + " " + y0 + " Q" + mx + " " + my + " " + x1 + " " + y1 + '" stroke="#7a5233" stroke-width="' + (10 - i * 0.5).toFixed(1) + '" fill="none" stroke-linecap="round"/>');
      canopy.push('<circle cx="' + (cx + side * len * 0.62).toFixed(0) + '" cy="' + (y0 - 46).toFixed(0) + '" r="62"/>', '<circle cx="' + x1.toFixed(0) + '" cy="' + (y1 + 4).toFixed(0) + '" r="48"/>');
      var m = sd.recs.length;
      sd.recs.forEach(function (r, k) {
        var t = 0.28 + 0.72 * (k + 0.5) / m;
        var bx = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * mx + t * t * x1;
        var by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
        var dx = 2 * (1 - t) * (mx - cx) + 2 * t * (x1 - mx), dy = 2 * (1 - t) * (my - y0) + 2 * t * (y1 - my);
        var L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
        var off = (k % 2 ? 1 : -1) * (11 + (k % 3) * 6);
        var lx = bx + nx * off, ly = by + ny * off;
        var ang = Math.atan2(dy, dx) * 180 / Math.PI + (k % 2 ? 40 : -40);
        var p = r.total ? r.done / r.total : 0;
        var fill = p >= 1 ? "#2e9e5b" : p > 0 ? "#a6d8b0" : "#ffffff";
        var stroke = p >= 1 ? "#1f7a43" : p > 0 ? "#4fae69" : "#b7c8bb";
        leaves.push('<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="12" ry="6.5" transform="rotate(' + ang.toFixed(0) + " " + lx.toFixed(1) + " " + ly.toFixed(1) + ')" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"><title>' + esc(r.title) + " — " + AR(pct(r.done, r.total)) + "٪</title></ellipse>");
      });
      var tx = Math.max(150, Math.min(W - 150, x1 + side * 6)).toFixed(0);
      labels.push('<text x="' + tx + '" y="' + (y1 - 26).toFixed(0) + '" font-size="14" font-weight="700" fill="#16423c" text-anchor="middle"' + halo + ">" + esc(short(sd.name)) + "</text>");
      labels.push('<text x="' + tx + '" y="' + (y1 - 10).toFixed(0) + '" font-size="13" font-weight="700" fill="#2e9e5b" text-anchor="middle"' + halo + ">" + AR(pct(sd.done, sd.total)) + "٪</text>");
    });
    var P = pct(S.done, S.total);
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" font-family="IBM Plex Sans Arabic, Tahoma, sans-serif" direction="rtl">');
    out.push('<rect width="' + W + '" height="' + H + '" fill="#f6faf7"/>');
    out.push('<g fill="#e2f1e5">' + canopy.join("") + '<ellipse cx="' + cx + '" cy="' + (top + 40) + '" rx="120" ry="80"/></g>');
    out.push('<ellipse cx="' + cx + '" cy="' + (base + 10) + '" rx="320" ry="20" fill="#d9e8da"/>');
    out.push('<path d="M' + (cx - 30) + " " + (base + 8) + " C" + (cx - 14) + " " + (base - 130) + " " + (cx - 16) + " " + (top + 60) + " " + cx + " " + (top - 10) +
      " C" + (cx + 16) + " " + (top + 60) + " " + (cx + 14) + " " + (base - 130) + " " + (cx + 30) + " " + (base + 8) + 'Z" fill="#7a5233"/>');
    out.push(branches.join(""), leaves.join(""), labels.join(""));
    out.push('<text x="' + cx + '" y="44" font-size="27" font-weight="700" fill="#0e3b37" text-anchor="middle">شجرة إنجاز ' + esc(S.s.school || "المدرسة") + "</text>");
    out.push('<text x="' + cx + '" y="76" font-size="16" fill="#4f6f69" text-anchor="middle">' + AR(P) + "٪ من الصفحات منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</text>");
    var ly = H - 14;
    out.push('<g font-size="13" fill="#4f6f69" text-anchor="start">' +
      '<ellipse cx="' + (cx + 170) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#2e9e5b"/><text x="' + (cx + 154) + '" y="' + ly + '">سجل مكتمل</text>' +
      '<ellipse cx="' + (cx + 40) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#a6d8b0" stroke="#4fae69"/><text x="' + (cx + 24) + '" y="' + ly + '">قيد الإنجاز</text>' +
      '<ellipse cx="' + (cx - 90) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#fff" stroke="#b7c8bb"/><text x="' + (cx - 106) + '" y="' + ly + '">لم يبدأ</text></g>');
    out.push("</svg>");
    return out.join("");
  }
  function svgToPng(svg, w, cb) {
    var img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    img.onload = function () {
      var c = document.createElement("canvas"), r = img.height / img.width;
      c.width = w; c.height = Math.round(w * r);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); c.toBlob(cb, "image/png");
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }
  function openTree() {
    var S = stats(), svg = treeSvg(S);
    var m = modal('<h2>🌳 شجرة إنجاز المدرسة</h2><p class="srx-sub">كل ورقة سجل، وكل غصن معيار. تخضرّ الورقة كلما أنجزت صفحات سجلها، فاملأ شجرتك قبل زيارة المشرف.</p>' +
      '<div class="srx-tree">' + svg + '</div><div class="srx-row"><button class="srx-btn pri" id="srxTreeDl">⬇ تنزيل صورة للمشاركة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxTreeDl").onclick = function () {
      svgToPng(svg, 1600, function (b) { if (b) saveFile("شجرة إنجاز " + (S.s.school || "المدرسة"), b, "png"); else toast("تعذّر تجهيز الصورة"); });
    };
  }

  /* ---------- 3) Voice input ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Rec) {
    var mic = document.createElement("button");
    mic.id = "srxMic"; mic.type = "button"; mic.textContent = "🎤";
    mic.setAttribute("aria-label", "اكتب بالصوت"); mic.title = "اكتب بالصوت";
    document.body.appendChild(mic);
    var target = null, rec = null;
    var editable = function (el) {
      if (!el || el === mic) return false;
      if (el.isContentEditable) return true;
      if (el.tagName === "TEXTAREA") return !el.readOnly && !el.disabled;
      return el.tagName === "INPUT" && /^(text|search|)$/i.test(el.getAttribute("type") || "") && !el.readOnly && !el.disabled;
    };
    var stop = function () { try { rec && rec.stop(); } catch (e) {} };
    document.addEventListener("focusin", function (e) {
      if (opt("voice", "1") !== "1") return;
      if (editable(e.target)) { target = e.target; mic.classList.add("on"); }
    });
    document.addEventListener("focusout", function () {
      setTimeout(function () { if (!rec && !editable(document.activeElement)) mic.classList.remove("on"); }, 200);
    });
    mic.addEventListener("mousedown", function (e) { e.preventDefault(); });   // keep the caret in the field
    mic.addEventListener("click", function () {
      if (rec) { stop(); return; }
      if (!target || !document.contains(target)) return;
      rec = new Rec(); rec.lang = "ar-SA"; rec.interimResults = false; rec.continuous = true;
      rec.onresult = function (ev) {
        var txt = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) txt += ev.results[i][0].transcript;
        if (!txt) return;
        target.focus();
        var cur = target.isContentEditable ? "" : (target.value || "");
        var pre = target.isContentEditable ? "" : cur.slice(0, target.selectionStart || 0);
        txt = (pre && !/\s$/.test(pre) ? " " : "") + txt.trim();
        if (!document.execCommand("insertText", false, txt) && !target.isContentEditable) {
          target.value = cur + txt; target.dispatchEvent(new Event("input", { bubbles: true }));
        }
      };
      rec.onerror = function (ev) {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح");
        else if (ev.error !== "no-speech" && ev.error !== "aborted") toast("تعذّر التعرّف على الصوت، حاول مرة أخرى");
      };
      rec.onend = function () { rec = null; mic.classList.remove("rec"); mic.textContent = "🎤"; mic.title = "اكتب بالصوت"; };
      try { rec.start(); mic.classList.add("rec"); mic.textContent = "■"; mic.title = "إيقاف التسجيل"; toast("🎤 تكلّم الآن… اضغط مرة أخرى للإيقاف"); }
      catch (e) { rec = null; }
    });
    addEventListener("hashchange", stop);
  }

  /* ---------- 4) Merge two backups ---------- */
  var isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  var empty = function (v) { return v == null || v === "" || (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length); };
  /* Lists are merged item by item only when every item has its own id (or name) and no
     two items share one; positional lists (scores, survey answers, member ids…) are taken
     whole from the newer copy, so nothing is reordered, deduplicated or lost. */
  function itemKey(x) {
    if (!isObj(x)) return null;
    return x.id != null && x.id !== "" ? "id:" + x.id : x.name ? "name:" + x.name : null;
  }
  function keyed(arr) {
    var seen = {};
    return arr.every(function (x) { var k = itemKey(x); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  function mergeVal(older, newer) {
    if (empty(newer)) return older === undefined ? newer : older;
    if (empty(older)) return newer;
    if (Array.isArray(older) && Array.isArray(newer)) {
      if (!keyed(older) || !keyed(newer)) return newer;
      var map = new Map(), order = [];
      older.concat(newer).forEach(function (x) {
        var k = itemKey(x);
        if (!map.has(k)) order.push(k);
        map.set(k, map.has(k) ? mergeVal(map.get(k), x) : x);
      });
      return order.map(function (k) { return map.get(k); });
    }
    if (isObj(older) && isObj(newer)) {
      var o = {};
      Object.keys(older).concat(Object.keys(newer)).forEach(function (k) { if (!(k in o)) o[k] = mergeVal(older[k], newer[k]); });
      return o;
    }
    return newer;
  }
  function count(b) {
    var n = function (o) { return o ? Object.keys(o).length : 0; };
    return { staff: (b.staff || []).length, comm: n(b.committees), pages: n(b.pages), done: Object.keys(b.done || {}).filter(function (k) { return b.done[k]; }).length, extra: n(b.extra) };
  }
  function openMerge() {
    var m = modal('<h2>🔀 دمج نسختين احتياطيتين</h2><p class="srx-sub">لو عمل أكثر من شخص على أجهزة مختلفة (القائد والوكيل مثلًا): نزّل نسخة احتياطية من كل جهاز، ثم اخترهما هنا لتحصل على ملف واحد يجمع عمل الجميع. بياناتك الحالية لا تتغير؛ استرجع الملف المدموج من صفحة «النسخة الاحتياطية» عندما تكون جاهزًا.</p>' +
      '<label class="srx-file"><b>النسخة الأولى</b><input type="file" accept=".json,application/json" id="srxF1"><small id="srxI1"></small></label>' +
      '<label class="srx-file"><b>النسخة الثانية</b><input type="file" accept=".json,application/json" id="srxF2"><small id="srxI2"></small></label>' +
      '<div class="srx-sum" id="srxSum" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxGo" disabled>⬇ تنزيل النسخة المدموجة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var files = [null, null];
    var read = function (i) {
      var inp = m.el.querySelector("#srxF" + (i + 1)), info = m.el.querySelector("#srxI" + (i + 1));
      inp.onchange = function () {
        files[i] = null; info.textContent = ""; update();
        var f = inp.files[0]; if (!f) return;
        f.text().then(function (t) {
          var d; try { d = JSON.parse(t); } catch (e) {}
          if (!d || d.app !== "school-records") { info.textContent = "⚠️ هذا الملف ليس نسخة احتياطية من السجلات المدرسية"; return; }
          files[i] = d; var c = count(d);
          info.textContent = "✓ " + (d.settings && d.settings.school || "") + " · " + (d.at ? new Date(d.at).toLocaleDateString("ar-SA") : "") +
            " · " + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة · " + AR(c.done) + " صفحة منجزة";
          if (d.at) { var O = SR("O"); try { info.textContent = info.textContent.replace(new Date(d.at).toLocaleDateString("ar-SA"), O(d.at.slice(0, 10))); } catch (e) {} }
          update();
        });
      };
    };
    var merged = null;
    var update = function () {
      var go = m.el.querySelector("#srxGo"), sum = m.el.querySelector("#srxSum");
      merged = null; go.disabled = true; sum.hidden = true;
      if (!files[0] || !files[1]) return;
      var a = files[0], b = files[1];
      if ((a.at || "") > (b.at || "")) { var t = a; a = b; b = t; }      // b = the newer copy wins conflicts
      var keep = { app: "school-records", v: Math.max(+a.v || 1, +b.v || 1), at: new Date().toISOString() };
      merged = Object.assign({}, mergeVal(a, b), keep);
      merged.done = Object.assign({}, a.done || {}, b.done || {});
      Object.keys(merged.done).forEach(function (k) { merged.done[k] = !!((a.done || {})[k] || (b.done || {})[k]); });
      var c = count(merged);
      sum.innerHTML = "<b>النتيجة بعد الدمج:</b><br>" + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة وفريقًا · " + AR(c.done) + " صفحة منجزة · " + AR(c.pages) + " صفحة معدّلة<br><small>عند اختلاف القيمة نفسها في النسختين تُعتمد النسخة الأحدث.</small>";
      sum.hidden = false; go.disabled = false;
    };
    read(0); read(1);
    m.el.querySelector("#srxGo").onclick = function () {
      if (!merged) return;
      var name = "نسخة مدموجة - " + ((merged.settings && merged.settings.school) || "السجلات المدرسية") + " - " + new Date().toISOString().slice(0, 10);
      saveFile(name, new Blob([JSON.stringify(merged)], { type: "application/json" }), "json");
    };
  }

  /* ---------- 5) Visit-file presentation ---------- */
  function openPresentation() {
    var S = stats(), P = pct(S.done, S.total), s = S.s;
    var slides = [];
    slides.push('<div id="srxLogo"></div><h1>' + esc(s.school || "المدرسة") + '</h1><p class="lead">' + esc([s.admin, s.stage ? "المرحلة " + s.stage : "", s.year ? "العام الدراسي " + s.year + "هـ" : ""].filter(Boolean).join(" · ")) + "</p>" +
      (s.principal ? '<p class="lead">قائد المدرسة: ' + esc(s.principal) + "</p>" : ""));
    slides.push('<h2>جاهزية السجلات</h2><div class="big">' + AR(P) + '٪</div><p class="lead">' + AR(S.done) + " من " + AR(S.total) + " صفحة منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</p>");
    slides.push('<h2>الإنجاز حسب المعايير</h2><div class="srx-bars">' + S.stds.map(function (sd) {
      var p = pct(sd.done, sd.total);
      return "<div><span>" + esc(short(sd.name)) + '</span><i><b style="width:' + p + '%"></b></i><span>' + AR(p) + "٪</span></div>";
    }).join("") + "</div>");
    slides.push('<h2>شجرة إنجاز المدرسة</h2><div class="srx-tree">' + treeSvg(S) + "</div>");
    slides.push('<h2>فريق المدرسة</h2><div class="srx-kpis"><div><b>' + AR(S.staff) + "</b>منسوبًا</div><div><b>" + AR(S.committees.length) + "</b>لجنة وفريقًا</div><div><b>" + AR(S.evidence) + "</b>شاهدًا موثّقًا</div></div>" +
      (S.committees.length ? '<div class="srx-clist" style="margin-top:20px">' + S.committees.map(function (c) { return "• " + esc(c.name) + " (" + AR(c.members) + ")"; }).join("<br>") + "</div>" : ""));
    slides.push("<h1>شكرًا لزيارتكم</h1><p class=\"lead\">" + esc(s.school || "") + "</p>");

    var el = document.createElement("div");
    el.className = "srx-pres"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "عرض ملف الزيارة");
    el.innerHTML = slides.map(function (h, i) { return '<section class="srx-slide' + (i ? "" : " on") + '">' + h + "</section>"; }).join("") +
      '<div class="srx-nav"><button id="srxNext">التالي ←</button><div class="srx-dots">' + slides.map(function (_, i) { return '<i class="' + (i ? "" : "on") + '"></i>'; }).join("") +
      '</div><span style="display:flex;gap:8px"><button id="srxPrev">→ السابق</button><button id="srxX">✕ إنهاء</button></span></div>';
    document.body.appendChild(el);
    var i = 0, secs = el.querySelectorAll(".srx-slide"), dots = el.querySelectorAll(".srx-dots i");
    var go = function (n) {
      i = Math.max(0, Math.min(secs.length - 1, n));
      secs.forEach(function (x, k) { x.classList.toggle("on", k === i); });
      dots.forEach(function (x, k) { x.classList.toggle("on", k === i); });
    };
    var end = function () {
      document.removeEventListener("keydown", key);
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      el.remove();
    };
    var key = function (e) {
      if (e.key === "Escape") end();
      else if (e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(i + 1); }   // RTL: left = next
      else if (e.key === "ArrowRight" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
    };
    document.addEventListener("keydown", key);
    el.querySelector("#srxNext").onclick = function () { go(i + 1); };
    el.querySelector("#srxPrev").onclick = function () { go(i - 1); };
    el.querySelector("#srxX").onclick = end;
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(dx > 0 ? i + 1 : i - 1);   // RTL: swipe right = next
    });
    if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    var qn = SR("qn");
    if (typeof qn === "function") qn().then(function (src) {
      var box = el.querySelector("#srxLogo"); if (src && box) box.innerHTML = '<img class="logo" src="' + esc(src) + '" alt="شعار المدرسة">';
    }).catch(function () {});
  }

  /* ---------- 6) Student QR cards + camera scanner for late arrivals ---------- */
  var JSQR_SRC = "jsqr.80ce3eb485.js";                      // filled in by tools/build-extras.py
  var CODE_PREFIX = "SRS:";                       // card QR = "SRS:" + student id (no names inside)
  var students = function () { try { return (SR("lA") || function () { return []; })() || []; } catch (e) { return []; } };
  var classes = function () { try { return (SR("fA") || function () { return []; })() || []; } catch (e) { return []; } };
  var hhmm = function () { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); };

  function cardHtml(s, S) {
    var q = window.qrcode(0, "M"); q.addData(CODE_PREFIX + s.id); q.make();
    return '<div style="width:85mm;height:54mm;box-sizing:border-box;border:.3mm solid #0e5c55;border-radius:3mm;overflow:hidden;display:flex;flex-direction:column;background:#fff;direction:rtl;font-family:\'IBM Plex Sans Arabic\',sans-serif">' +
      '<div style="background:#0e5c55;color:#fff;padding:2mm 3mm;font:700 8.5pt/1.3 \'IBM Plex Sans Arabic\',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(S.school || "المدرسة") + "</div>" +
      '<div style="flex:1;display:flex;align-items:center;gap:3mm;padding:2.5mm 3mm">' +
      '<div style="flex:1;min-width:0"><div style="font:700 12pt/1.35 \'IBM Plex Sans Arabic\',sans-serif;color:#14211f">' + esc(s.name) + '</div>' +
      '<div style="font:500 9pt/1.6 \'IBM Plex Sans Arabic\',sans-serif;color:#4f6f69">الفصل: ' + esc(s.cls || "—") + "</div>" +
      '<div style="font:400 7pt/1.5 \'IBM Plex Sans Arabic\',sans-serif;color:#7a8f8a;margin-top:1mm">بطاقة الطالب' + (S.year ? " · " + esc(S.year) + "هـ" : "") + "</div></div>" +
      '<img src="' + q.createDataURL(6, 0) + '" alt="" style="width:30mm;height:30mm;image-rendering:pixelated;flex:none"></div></div>';
  }
  function printCards(cls) {
    var Ks = SR("Ks"), S = (SR("B") || {}).settings || {};
    var list = students().filter(function (s) { return s && s.id && s.name && (!cls || s.cls === cls); });
    if (!list.length) { toast("لا يوجد طلاب في هذا الفصل. أضفهم من «الطلاب والفصول»."); return; }
    list.sort(function (a, b) { return String(a.cls || "").localeCompare(String(b.cls || ""), "ar") || String(a.name).localeCompare(String(b.name), "ar"); });
    var rows = [];
    for (var i = 0; i < list.length; i += 2)
      rows.push('<div class="srx-cardrow" style="display:flex;gap:6mm;justify-content:center;margin:0 0 5mm">' + cardHtml(list[i], S) + (list[i + 1] ? cardHtml(list[i + 1], S) : '<div style="width:85mm"></div>') + "</div>");
    var title = "بطاقات الطلاب" + (cls ? " - " + cls : "");
    if (typeof Ks === "function") Ks(title, [{ title: title, html: '<p style="text-align:center;font-size:10pt;color:#555;margin:0 0 4mm">قصّ البطاقات على الحواف، ويمكن تغليفها لتدوم طوال العام. الرمز لا يحتوي اسم الطالب.</p>' + rows.join("") }]);
  }

  var saving = Promise.resolve();
  function markLate(stu, undo) {
    var job = saving.then(function () {
      var X = SR("X"), W = SR("W"), I = SR("I");
      var day = X(), month = day.slice(0, 7).replace("-", "_");
      var key = "att_" + month, rec = JSON.parse(JSON.stringify(I(key, { days: {} }) || { days: {} }));
      rec.days = rec.days || {};
      var d = rec.days[day] || { abs: [], late: [] }; d.abs = d.abs || []; d.late = d.late || [];
      var had = d.late.indexOf(stu.id) >= 0;
      if (!undo && had) return "dup";
      if (undo) d.late = d.late.filter(function (x) { return x !== stu.id; });
      else { d.late.push(stu.id); d.abs = d.abs.filter(function (x) { return x !== stu.id; }); }   // came late, so not absent
      rec.days[day] = d;
      var tk = "xlate_" + month, times = JSON.parse(JSON.stringify(I(tk, {}) || {}));
      times[day] = times[day] || {};
      if (undo) delete times[day][stu.id]; else times[day][stu.id] = hhmm();
      return Promise.resolve(W(key, rec)).then(function () { return W(tk, times); }).then(function () { return undo ? "undone" : "ok"; });
    });
    saving = job.catch(function () {});
    return job;
  }
  function todayLate() {
    var X = SR("X"), I = SR("I"); if (!X || !I) return [];
    var day = X(), month = day.slice(0, 7).replace("-", "_");
    var d = ((I("att_" + month, { days: {} }) || {}).days || {})[day] || {};
    var times = ((I("xlate_" + month, {}) || {})[day]) || {};
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    return (d.late || []).map(function (id) { return { s: byId[id] || { id: id, name: "طالب غير معروف" }, t: times[id] || "" }; }).reverse();
  }
  function beep(ok) {
    try {
      var A = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
      var o = A.createOscillator(), g = A.createGain(); o.connect(g); g.connect(A.destination);
      o.frequency.value = ok ? 880 : 300; g.gain.value = 0.15; o.start(); o.stop(A.currentTime + (ok ? 0.12 : 0.3));
    } catch (e) {}
    try { var ua = navigator.userActivation; if (navigator.vibrate && (!ua || ua.hasBeenActive)) navigator.vibrate(ok ? 60 : [80, 60, 80]); } catch (e) {}
  }
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = JSQR_SRC; s.onload = function () { window.jsQR ? res(window.jsQR) : rej(); }; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function openScanner() {
    var m = modal('<h2>📷 مسح بطاقات المتأخرين</h2><p class="srx-sub">وجّه الكاميرا إلى رمز بطاقة الطالب؛ يُسجَّل متأخرًا اليوم في «الحضور والغياب» فورًا.</p>' +
      '<div class="srx-cam"><video playsinline muted></video><i></i></div>' +
      '<div class="srx-scanmsg" id="srxMsg" aria-live="assertive">جارٍ تشغيل الكاميرا…</div>' +
      '<div class="srx-row" style="margin-top:8px"><input class="srx-in" id="srxManual" list="srxStuDL" placeholder="نسي بطاقته؟ اكتب اسمه…" autocomplete="off"><button class="srx-btn" id="srxAdd">تسجيل</button></div>' +
      '<datalist id="srxStuDL">' + students().map(function (s) { return '<option value="' + esc(s.name) + '">' + esc(s.cls || "") + "</option>"; }).join("") + "</datalist>" +
      '<h3 class="srx-h3">متأخرو اليوم <span id="srxCount"></span></h3><ul class="srx-late" id="srxList"></ul>' +
      '<div class="srx-row"><button class="srx-btn" data-close>إنهاء</button></div>');
    var video = m.el.querySelector("video"), msg = m.el.querySelector("#srxMsg"), stream = null, stopped = false, last = {}, timer = null;
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    var render = function () {
      var L = todayLate();
      m.el.querySelector("#srxCount").textContent = "(" + AR(L.length) + ")";
      m.el.querySelector("#srxList").innerHTML = L.map(function (x) {
        return "<li><b>" + esc(x.s.name) + "</b><span>" + esc(x.s.cls || "") + "</span><span class=\"num\">" + AR(x.t) + '</span><button type="button" data-undo="' + esc(x.s.id) + '" title="إلغاء التسجيل">✕</button></li>';
      }).join("") || '<li class="empty">لم يُسجَّل أحد بعد.</li>';
    };
    var show = function (text, kind) { msg.textContent = text; msg.className = "srx-scanmsg " + (kind || ""); };
    var handle = function (stu) {
      if (!stu) { beep(false); show("⚠️ بطاقة غير معروفة — ليست لطالب في هذه المدرسة", "bad"); return; }
      markLate(stu).then(function (r) {
        if (r === "dup") { beep(false); show("ℹ️ " + stu.name + " مسجّل متأخرًا من قبل", "warn"); }
        else { beep(true); show("✓ " + stu.name + " · " + (stu.cls || "") + " · " + AR(hhmm()), "ok"); }
        render();
      }).catch(function () { beep(false); show("تعذّر الحفظ، حاول مرة أخرى", "bad"); });
    };
    var onCode = function (raw) {
      var now = Date.now(); if (last[raw] && now - last[raw] < 4000) return; last[raw] = now;
      if (raw.indexOf(CODE_PREFIX) !== 0) { beep(false); show("⚠️ هذا ليس رمز بطاقة طالب", "bad"); return; }
      handle(byId[raw.slice(CODE_PREFIX.length)]);
    };
    m.el.querySelector("#srxAdd").onclick = function () {
      var inp = m.el.querySelector("#srxManual"), v = inp.value.trim(); if (!v) return;
      var hit = students().filter(function (s) { return s.name === v; });
      if (hit.length === 1) { handle(hit[0]); inp.value = ""; } else show(hit.length ? "أكثر من طالب بهذا الاسم؛ استخدم البطاقة" : "لم أجد طالبًا بهذا الاسم", "bad");
    };
    m.el.querySelector("#srxManual").addEventListener("keydown", function (e) { if (e.key === "Enter") m.el.querySelector("#srxAdd").click(); });
    m.el.querySelector("#srxList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-undo]"); if (!b) return;
      var stu = byId[b.getAttribute("data-undo")] || { id: b.getAttribute("data-undo") };
      markLate(stu, true).then(function () { show("أُلغي تسجيل " + (stu.name || "الطالب"), ""); render(); });
    });
    var cleanup = function () {
      stopped = true; clearTimeout(timer);
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      var re = SR("Cs"); if (/^#attendance$/.test(location.hash) && typeof re === "function") try { re(); } catch (e) {}
    };
    var origClose = m.close; m.close = function () { cleanup(); origClose(); };
    new MutationObserver(function (_, ob) { if (!document.contains(m.el)) { cleanup(); ob.disconnect(); } }).observe(document.body, { childList: true });
    render();
    if (!students().length) { show("أضف قائمة الطلاب أولًا من «الطلاب والفصول».", "bad"); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { show("المتصفح لا يسمح بالكاميرا هنا؛ استخدم خانة الاسم بالأسفل.", "bad"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false }).then(function (s) {
      if (stopped) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      stream = s; video.srcObject = s; return video.play();
    }).then(function () {
      if (stopped || !stream) return;
      var useNative = "BarcodeDetector" in window;
      var detector = null;
      var ready = useNative
        ? window.BarcodeDetector.getSupportedFormats().then(function (f) { if (f.indexOf("qr_code") < 0) throw 0; detector = new window.BarcodeDetector({ formats: ["qr_code"] }); })
        : Promise.reject();
      var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
      ready.catch(function () { detector = null; return loadJsQR(); }).then(function () {
        show("جاهز — وجّه الكاميرا إلى البطاقة", "");
        var tick = function () {
          if (stopped) return;
          var p;
          if (detector) p = detector.detect(video).then(function (r) { return r[0] && r[0].rawValue; });
          else {
            var w = Math.min(640, video.videoWidth || 640), h = Math.round(w * (video.videoHeight || 480) / (video.videoWidth || 640));
            canvas.width = w; canvas.height = h; ctx.drawImage(video, 0, 0, w, h);
            var r = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
            p = Promise.resolve(r && r.data);
          }
          p.then(function (code) { if (code) onCode(code); }).catch(function () {}).then(function () { timer = setTimeout(tick, 250); });
        };
        tick();
      }).catch(function () { show("تعذّر تشغيل قارئ الرموز؛ استخدم خانة الاسم بالأسفل.", "bad"); });
    }).catch(function (err) {
      show(err && err.name === "NotAllowedError" ? "اسمح للموقع باستخدام الكاميرا من إعدادات المتصفح، أو استخدم خانة الاسم." : "لم أجد كاميرا؛ استخدم خانة الاسم بالأسفل.", "bad");
    });
  }
  function openCards() {
    var cl = classes();
    var m = modal('<h2>🪪 بطاقات الطلاب وماسح التأخر</h2><p class="srx-sub">اطبع لكل طالب بطاقة عليها رمز، ثم امسح بطاقات المتأخرين بكاميرا الجوال عند البوابة؛ يُسجَّلون في «الحضور والغياب» فورًا مع وقت الوصول.</p>' +
      '<div class="srx-row" style="align-items:center"><label style="font-weight:700">الفصل <select class="srx-in" id="srxCls" style="width:auto"><option value="">كل الفصول</option>' +
      cl.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("") + '</select></label><button class="srx-btn" id="srxPrintCards">🖨️ طباعة البطاقات (PDF)</button></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxOpenScan">📷 فتح ماسح المتأخرين</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxPrintCards").onclick = function () { var c = m.el.querySelector("#srxCls").value; m.close(); printCards(c); };
    m.el.querySelector("#srxOpenScan").onclick = function () { m.close(); openScanner(); };
  }
  css.textContent += [
    ".srx-cam{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:4/3;max-height:52vh;margin:0 auto}",
    ".srx-cam video{width:100%;height:100%;object-fit:cover;display:block}",
    ".srx-cam i{position:absolute;inset:18% 22%;border:3px solid #f2b53a;border-radius:14px;box-shadow:0 0 0 999px #0005}",
    ".srx-scanmsg{margin-top:10px;padding:10px 14px;border-radius:10px;font-weight:700;background:var(--auto-bg,#f2f6f4);font-size:16px;min-height:24px}",
    ".srx-scanmsg.ok{background:#e3f5e9;color:#1f7a43}.srx-scanmsg.warn{background:#fff6dd;color:#8a6500}.srx-scanmsg.bad{background:#fde8e6;color:#a23a2e}",
    ".srx-in{font:inherit;flex:1;min-width:0;border:1px solid var(--rule,#c9d3cf);border-radius:10px;padding:9px 12px;background:var(--sheet,#fff);color:inherit}",
    ".srx-h3{margin:16px 0 6px;font-size:16px}",
    ".srx-late{list-style:none;margin:0;padding:0;max-height:30vh;overflow:auto;border:1px solid var(--rule,#e1e8e4);border-radius:10px}",
    ".srx-late li{display:grid;grid-template-columns:1fr auto auto auto;gap:10px;align-items:center;padding:8px 12px;border-top:1px solid var(--rule,#eef2f0)}",
    ".srx-late li:first-child{border-top:0}.srx-late li.empty{display:block;opacity:.7}",
    ".srx-late li span{opacity:.75;font-size:14px}.srx-late button{border:0;background:none;color:#a23a2e;font-size:16px;cursor:pointer;padding:2px 6px}"
  ].join("\n");

  /* ---------- 7) Read-only share links ----------
     The page(s) are rendered the way the PDF export renders them, compressed into the link itself
     (view.html#d=…), so nothing is uploaded anywhere. view.html sanitises what it shows. */
  function currentRecord() {
    var m = /^#r-(.+)$/.exec(location.hash || ""); if (!m) return null;
    var rn = SR("rn") || {}, id = m[1], n = 0, mm = /^(.*)-(\d+)$/.exec(id);
    if (!rn[id] && mm && rn[mm[1]]) { id = mm[1]; n = +mm[2] - 1; }
    var rec = rn[id]; if (!rec) return null;
    return { rec: rec, page: Math.max(0, Math.min(rec.pages.length - 1, n)) };
  }
  var b64url = function (buf) {
    var u = new Uint8Array(buf), s = "";
    for (var i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  var stripImgs = function (html) {      // keep only the site's own images; uploads/logos stay private and the link short
    return String(html || "").replace(/<img\b[^>]*>/gi, function (t) {
      var s = (t.match(/\bsrc="([^"]*)"/i) || [])[1] || "";
      return /\/img\/[0-9a-f]{12}\.jpg$/.test(s) ? t : "";
    });
  };
  function buildLink(cur, whole) {
    var To = SR("To"), Bl = SR("Bl"), Ko = SR("Ko"), Ls = SR("Ls"), S = (SR("B") || {}).settings || {};
    var pages = To(whole ? Ko(cur.rec) : Bl(cur.rec, cur.page));
    var X = SR("X"), O = SR("O"), at = ""; try { at = O(X()); } catch (e) {}
    var payload = {
      v: 1, s: S.school || "", at: at,
      t: cur.rec.title + (whole ? "" : " — " + (pages[0] && pages[0].title || "")),
      h: stripImgs(Ls()),
      p: pages.map(function (p) { return { t: p.title || "", h: stripImgs(p.html) }; })
    };
    var stream = new Blob([JSON.stringify(payload)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return new Response(stream).arrayBuffer().then(function (buf) {
      return { url: siteBase().replace(/[^/]*$/, "") + "view.html" + "#d=" + b64url(buf), pages: pages.length };
    });
  }
  function openShare() {
    var cur = currentRecord(); if (!cur) return;
    if (!window.CompressionStream) { toast("متصفحك لا يدعم إنشاء روابط المشاركة؛ حدّثه أو استخدم متصفحًا آخر."); return; }
    var n = cur.rec.pages.length;
    var m = modal('<h2>🔗 مشاركة للاطلاع</h2><p class="srx-sub">رابط يفتح السجل للقراءة فقط على أي جوال، دون حساب. المحتوى داخل الرابط نفسه ولا يُرفع إلى أي خادم؛ لذلك <b>كل من يصله الرابط يستطيع قراءة ما فيه</b>، فأرسله لمن يحق له الاطلاع فقط. والرابط نسخة من هذه اللحظة: إن عدّلت السجل فشارك رابطًا جديدًا.</p>' +
      '<div class="srx-row"><label class="srx-pick"><input type="radio" name="srxWhat" value="page" checked> هذه الصفحة فقط</label>' +
      (n > 1 ? '<label class="srx-pick"><input type="radio" name="srxWhat" value="all"> السجل كاملًا (' + AR(n) + " صفحة)</label>" : "") + "</div>" +
      '<div class="srx-sum" id="srxLinkInfo">جارٍ تجهيز الرابط…</div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxShareGo" disabled>مشاركة</button><button class="srx-btn" id="srxCopy" disabled>نسخ الرابط</button><button class="srx-btn" id="srxOpenV" disabled>معاينة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var link = null, title = cur.rec.title;
    var make = function () {
      var whole = (m.el.querySelector("[name=srxWhat]:checked") || {}).value === "all";
      var info = m.el.querySelector("#srxLinkInfo"); info.textContent = "جارٍ تجهيز الرابط…";
      ["#srxShareGo", "#srxCopy", "#srxOpenV"].forEach(function (s) { m.el.querySelector(s).disabled = true; });
      buildLink(cur, whole).then(function (r) {
        link = r.url;
        var len = link.length, kb = Math.round(len / 1024);
        info.innerHTML = "✓ الرابط جاهز · " + AR(r.pages) + " صفحة · " + AR(kb || 1) + " ك.ب" +
          (len > 60000 ? '<br><b style="color:#a23a2e">الرابط طويل جدًا وقد لا يُرسَل في واتساب؛ شارك صفحة واحدة بدل السجل كاملًا.</b>' :
           len > 8000 ? "<br><small>رابط طويل نسبيًا؛ يعمل في واتساب، وقد لا يعمل في الرسائل النصية.</small>" : "");
        ["#srxShareGo", "#srxCopy", "#srxOpenV"].forEach(function (s) { m.el.querySelector(s).disabled = false; });
      }).catch(function () { info.textContent = "تعذّر تجهيز الرابط."; });
    };
    m.el.querySelectorAll("[name=srxWhat]").forEach(function (r) { r.onchange = make; });
    m.el.querySelector("#srxCopy").onclick = function () {
      if (!link) return;
      (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () { toast("✓ نُسخ الرابط"); }, function () { window.prompt("انسخ الرابط:", link); });
    };
    m.el.querySelector("#srxOpenV").onclick = function () { if (link) window.open(link, "_blank", "noopener"); };
    m.el.querySelector("#srxShareGo").onclick = function () {
      if (!link) return;
      var text = "📄 " + title + " — للاطلاع";
      if (navigator.share) navigator.share({ title: title, text: text, url: link }).catch(function () {});
      else window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + link), "_blank", "noopener");
    };
    make();
  }
  css.textContent += "\n.srx-pick{display:inline-flex;align-items:center;gap:6px;font-weight:700;border:1px solid var(--rule,#d5ddd9);border-radius:10px;padding:8px 12px;cursor:pointer}";

  /* ---------- 8) «صباح المدير» read aloud ----------
     Uses the device's own Arabic text-to-speech (no service, nothing leaves the device).
     Each card is spoken as its own utterance (long ones get cut off in some browsers) and
     outlined while it is read. */
  var TTS = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
  var HMONTHS = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
  var EMOJI = /[\p{Extended_Pictographic}⬜⬛■-◿←-⇿️‍]/gu;
  function speakable(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll("a,button,.btn,input,select,textarea").forEach(function (x) { x.remove(); });
    c.querySelectorAll("li").forEach(function (li) { li.appendChild(document.createTextNode("، ")); });
    c.querySelectorAll("h1,h2,h3,b,p,small,div,span").forEach(function (x) { x.appendChild(document.createTextNode(" ")); });
    var t = (c.textContent || "").replace(/[‎‏]/g, "");
    t = t.replace(/([٠-٩0-9]{1,2})\/([٠-٩0-9]{1,2})\/([٠-٩0-9]{4})\s*هـ/g, function (_, d, mo, y) {
      var n = +String(mo).replace(/[٠-٩]/g, function (x) { return "٠١٢٣٤٥٦٧٨٩".indexOf(x); });
      return d + " " + (HMONTHS[n - 1] || mo) + " " + y + " هجرية";
    });
    t = t.replace(/(^|[^٠-٩0-9/])([١-٩1-9])\/([١-٩1-9])(?![٠-٩0-9/])/g, "$1صف $2 شعبة $3")   // ١/٣ → صف ١ شعبة ٣
      .replace(/[·•—–]/g, "، ").replace(/…/g, "");
    return t.replace(EMOJI, " ").replace(/\s+/g, " ").replace(/\s+([.،:])/g, "$1")
      .replace(/([.،:])(\s*[.،])+/g, "$1").replace(/[\s.،]+$/, "").trim();
  }
  function arVoice() {
    var vs = TTS.getVoices().filter(function (v) { return /^ar/i.test(v.lang); });
    return vs.filter(function (v) { return /SA/i.test(v.lang); })[0] || vs[0] || null;
  }
  var speaking = null;
  function stopSpeaking() {
    if (!speaking) return;
    speaking = null; try { TTS.cancel(); } catch (e) {}
    document.querySelectorAll(".srx-speaking").forEach(function (x) { x.classList.remove("srx-speaking"); });
    var b = document.getElementById("srxListen"); if (b) b.textContent = "🔊 استمع إلى ملخص اليوم";
  }
  function speakMorning() {
    if (speaking) { stopSpeaking(); return; }
    var pp = document.querySelector(".panel-page"); if (!pp) return;
    var parts = [], head = pp.querySelector("header");
    if (head) { var h = head.cloneNode(true); h.querySelectorAll(".backlink").forEach(function (x) { x.remove(); }); parts.push({ el: null, text: speakable(h) }); }
    pp.querySelectorAll("section.mbox, section.card").forEach(function (s) { var t = speakable(s); if (t) parts.push({ el: s, text: t + "." }); });
    if (!parts.length) return;
    var voice = arVoice();
    if (!voice && TTS.getVoices().length) toast("لا يوجد صوت عربي في جهازك؛ أضفه من إعدادات الجهاز (القراءة الصوتية) ليُقرأ الملخص بالعربية.");
    var token = speaking = {};
    var btn = document.getElementById("srxListen"); if (btn) btn.textContent = "⏹ إيقاف القراءة";
    var i = 0;
    var next = function () {
      if (speaking !== token) return;
      document.querySelectorAll(".srx-speaking").forEach(function (x) { x.classList.remove("srx-speaking"); });
      if (i >= parts.length) { stopSpeaking(); return; }
      var p = parts[i++], u = new SpeechSynthesisUtterance(p.text);
      u.lang = voice ? voice.lang : "ar-SA"; if (voice) u.voice = voice; u.rate = 0.95;
      if (p.el) { p.el.classList.add("srx-speaking"); p.el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      u.onend = next; u.onerror = function (e) { if (e.error !== "interrupted" && e.error !== "canceled") next(); };
      TTS.speak(u);
    };
    try { TTS.cancel(); } catch (e) {}
    next();
  }
  if (TTS) {
    TTS.getVoices(); if ("onvoiceschanged" in TTS) TTS.addEventListener("voiceschanged", function () {});
    addEventListener("hashchange", stopSpeaking);
    addEventListener("pagehide", stopSpeaking);
  }
  css.textContent += "\n.srx-speaking{outline:3px solid #f2b53a;outline-offset:3px;transition:outline-color .2s}" +
    "\n.srx-speakers{margin-top:10px}";

  /* ---------- 9) Calm, official pass (design critique 2026-12-04) ---------- */

  /* 9a) Arabic number–noun agreement in UI text: «٥٦ سجلات» → «٥٦ سجلًا», «٢ صفحة» → «صفحتان»,
     «١ مهمة» → «مهمة واحدة». Only plain text nodes in the interface; record pages, PDFs and
     fields are left alone. [singular, plural (3–10), dual, accusative (11–99), feminine] */
  var NOUNS = [
    ["سجل", "سجلات", "سجلان", "سجلًا"], ["صفحة", "صفحات", "صفحتان", "صفحةً", 1], ["طالب", "طلاب", "طالبان", "طالبًا"],
    ["لجنة", "لجان", "لجنتان", "لجنةً", 1], ["خطة", "خطط", "خطتان", "خطةً", 1], ["مهمة", "مهام", "مهمتان", "مهمةً", 1],
    ["تكليف", "تكليفات", "تكليفان", "تكليفًا"], ["ملاحظة", "ملاحظات", "ملاحظتان", "ملاحظةً", 1], ["معلم", "معلمين", "معلمان", "معلمًا"],
    ["أداة", "أدوات", "أداتان", "أداةً", 1], ["فصل", "فصول", "فصلان", "فصلًا"], ["حصة", "حصص", "حصتان", "حصةً", 1],
    ["شاهد", "شواهد", "شاهدان", "شاهدًا"], ["عضو", "أعضاء", "عضوان", "عضوًا"], ["نموذج", "نماذج", "نموذجان", "نموذجًا"],
    ["يوم", "أيام", "يومان", "يومًا"], ["اجتماع", "اجتماعات", "اجتماعان", "اجتماعًا"], ["برنامج", "برامج", "برنامجان", "برنامجًا"],
    ["زيارة", "زيارات", "زيارتان", "زيارةً", 1], ["رسالة", "رسائل", "رسالتان", "رسالةً", 1], ["درس", "دروس", "درسان", "درسًا"],
    ["منسوب", "منسوبين", "منسوبان", "منسوبًا"]
  ];
  var nounOf = {}, formList = [];
  NOUNS.forEach(function (n) {
    [n[0], n[1], n[2], n[3], n[3].replace(/[ً-ْ]/g, "")].forEach(function (f) { if (!nounOf[f]) { nounOf[f] = n; formList.push(f); } });
  });
  formList.sort(function (a, b) { return b.length - a.length; });
  var countRe = new RegExp("(^|[^0-9٠-٩٫.,/:+])([0-9٠-٩]+)\\s+(" + formList.join("|") + ")(?=$|[\\s.،,:؛!؟)»«\\-—])", "g");
  var toInt = function (s) { return +String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); };
  function agree(text) {
    if (!/[0-9٠-٩]\s+[ء-ي]/.test(text)) return text;
    return text.replace(countRe, function (all, pre, num, word) {
      var n = toInt(num), w = nounOf[word], h = n % 100;
      if (!w || n === 0) return all;
      if (n === 1) return pre + w[0] + (w[4] ? " واحدة" : " واحد");
      if (n === 2) return pre + w[2];
      if (h >= 3 && h <= 10) return pre + num + " " + w[1];
      if (h >= 11) return pre + num + " " + w[3];
      return pre + num + " " + w[0];
    });
  }
  var agreeSkip = function (n) { var p = n.parentElement; return !p || p.closest("textarea,input,select,[contenteditable],script,style,.doc,.paper,.pdfhost,.srv"); };
  var agreeNode = function (n) { if (agreeSkip(n)) return; var v = agree(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; };
  /* Stat tiles keep the number and its noun in separate elements: «<b>٥٦</b><span>سجل</span>». */
  var agreePair = function (numEl) {
    var lab = numEl.nextElementSibling, raw = numEl.textContent.trim();
    if (!lab || lab.children.length || !/^[0-9٠-٩]+$/.test(raw) || numEl.closest(".doc,.paper,.pdfhost,.srv")) return;
    var word = lab.textContent.trim(), w = nounOf[word], n = toInt(raw);
    if (!w || n === 0) return;
    var h = n % 100, want = n <= 2 ? w[0] : (h >= 3 && h <= 10) ? w[1] : h >= 11 ? w[3] : w[0];
    if (word !== want) lab.textContent = lab.textContent.replace(word, want);
  };
  var agreeTree = function (root) {
    if (root.nodeType === 3) { agreeNode(root); if (root.parentElement && root.parentElement.matches(".num")) agreePair(root.parentElement); return; }
    if (root.nodeType !== 1) return;
    if (root.matches(".num")) agreePair(root);
    root.querySelectorAll(".num").forEach(agreePair);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) agreeNode(t);
  };
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { if (m.type === "characterData") agreeTree(m.target); else m.addedNodes.forEach(agreeTree); });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) agreeTree(document.body);

  /* 9b) Attendance: every tick is saved at once (leaving the page used to drop unsaved ticks),
     absent/late are exclusive, the whole cell is the tap target, and «لا غياب» clears a class. */
  var attQueue = Promise.resolve(), attRefresh = null;
  function attSave() {
    var body = document.getElementById("attBody"); if (!body) return attQueue;
    var Q = SR("Q"), X = SR("X"), I = SR("I"), W = SR("W"); if (!Q || !I || !W) return attQueue;
    var day = Q("attdate", X()), key = "att_" + day.slice(0, 7).replace("-", "_");
    var ids = {}, abs = [], late = [];
    body.querySelectorAll("[data-abs]").forEach(function (c) { ids[c.dataset.abs] = 1; if (c.checked) abs.push(c.dataset.abs); });
    body.querySelectorAll("[data-late]").forEach(function (c) { ids[c.dataset.late] = 1; if (c.checked) late.push(c.dataset.late); });
    var st = document.getElementById("aStat"); if (st) st.textContent = "جارٍ الحفظ…";
    attQueue = attQueue.then(function () {
      var rec = JSON.parse(JSON.stringify(I(key, { days: {} }) || { days: {} })); rec.days = rec.days || {};
      var old = rec.days[day] || { abs: [], late: [] };
      rec.days[day] = {
        abs: (old.abs || []).filter(function (x) { return !ids[x]; }).concat(abs),
        late: (old.late || []).filter(function (x) { return !ids[x]; }).concat(late)
      };
      return Promise.resolve(W(key, rec)).then(function () {
        try { SR("J=false"); } catch (e) {}
        var s = document.getElementById("aStat"); if (s) { var d = new Date(); s.textContent = "✓ حُفظ تلقائيًا " + AR(("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2)); }
        clearTimeout(attRefresh);                   // refresh totals and the parents' message list once ticking stops
        attRefresh = setTimeout(function () {
          var Cs = SR("Cs"); if (!/^#attendance/.test(location.hash) || typeof Cs !== "function" || document.activeElement && document.activeElement.closest && document.activeElement.closest("#attBody select")) return;
          var y = scrollY; Cs(); scrollTo(0, y);
        }, 2500);
      });
    }).catch(function () { var s = document.getElementById("aStat"); if (s) s.textContent = "⚠️ تعذّر الحفظ — اضغط «حفظ»"; });
    return attQueue;
  }
  document.addEventListener("change", function (e) {
    var cb = e.target.closest && e.target.closest("#attBody [data-abs], #attBody [data-late]"); if (!cb) return;
    if (cb.checked) { var other = cb.closest("tr").querySelector(cb.hasAttribute("data-abs") ? "[data-late]" : "[data-abs]"); if (other) other.checked = false; }
    attSave();
  });
  document.addEventListener("click", function (e) {
    var td = e.target.closest && e.target.closest("#attBody td");
    if (td && e.target === td) { var cb = td.querySelector(":scope > input[type=checkbox]"); if (cb) cb.click(); }
    if (e.target.closest && e.target.closest("#srxAllHere")) {
      var body = document.getElementById("attBody"), on = body.querySelectorAll("[data-abs]:checked, [data-late]:checked");
      if (on.length && !window.confirm("سيُلغى تحديد " + AR(on.length) + " من الغياب والتأخر في هذا الفصل. متابعة؟")) return;
      on.forEach(function (c) { c.checked = false; });
      attSave().then(function () { toast("✓ سُجّل: لا غياب في هذا الفصل"); });
    }
  });
  function attDecorate() {
    var body = document.getElementById("attBody"); if (!body) return;
    body.querySelectorAll("tbody tr").forEach(function (tr) {       // idempotent: the app re-renders the table after saves
      var a = tr.querySelector("[data-abs]"); if (!a || /:/.test(a.getAttribute("aria-label") || "")) return;
      var nm = ((tr.querySelector(".snm") || {}).textContent || "").trim(); if (!nm) return;
      var l = tr.querySelector("[data-late]");
      a.setAttribute("aria-label", "غائب: " + nm); if (l) l.setAttribute("aria-label", "متأخر: " + nm);
    });
    var save = document.getElementById("aSave");
    if (save && !document.getElementById("srxAllHere") && body.querySelector("[data-abs]")) {
      save.insertAdjacentHTML("beforebegin", '<button class="btn" type="button" id="srxAllHere">✓ لا غياب في هذا الفصل</button>');
      var st = document.getElementById("aStat"); if (st && !st.textContent) st.textContent = "يُحفظ كل تحديد تلقائيًا";
    }
  }

  /* 9c) Home for returning users: the product pitch steps aside, extras fold away. */
  function homeCalm() {
    var home = !location.hash || location.hash === "#";
    var Q = SR("Q"), S = (SR("B") || {}).settings || {};
    var known = !!((Q && Q("hubrole", "")) || (S.school && !/^اسم المدرسة$/.test(S.school)));
    document.body.classList.toggle("srx-ret", home && known);
    var fun = home && document.querySelector(".funbar");
    if (fun && !fun.closest(".srx-more")) {
      var d = document.createElement("details"); d.className = "srx-more";
      d.innerHTML = "<summary>العدّاد التنازلي وأوسمة المدرسة</summary>";
      fun.parentNode.insertBefore(d, fun); d.appendChild(fun);
    }
  }

  /* 9d) «صباح المدير» greets the person using the site, not always the principal. */
  function morningGreet() {
    if (!/^#morning$/.test(location.hash)) return;
    var h1 = document.querySelector(".panel-page > header h1"); if (!h1 || h1.dataset.srxgreet) return;
    var Q = SR("Q"), role = Q ? Q("hubrole", "") : "", me = Q ? String(Q("perfme", "") || "") : "";
    h1.dataset.srxgreet = "1";
    if (!role || /^(principal|deputy|all)$/.test(role) || !me) return;
    h1.textContent = h1.textContent.replace(/(أ\.\s*)\S+/, "$1" + me.split(" ")[0]);
    document.title = "صباح المدرسة";
  }

  /* 9e) Lesson prep: say which fields a "prepared" lesson still lacks. */
  var PREP_NEED = ["الواجب", "الوسائل", "الأنشطة"];
  function prepHints() {
    if (!/^#weekprep/.test(location.hash)) return;
    document.querySelectorAll('.panel-page input[aria-label="عنوان الدرس"], .panel-page textarea[aria-label="عنوان الدرس"]').forEach(function (t) {
      var box = t.parentElement;
      while (box && box !== document.body && !box.querySelector('[aria-label="الواجب"]')) box = box.parentElement;
      if (!box || box === document.body || box.querySelectorAll('[aria-label="عنوان الدرس"]').length > 1) return;
      if (!t.value.trim()) { var o = box.querySelector(":scope > .srx-missing"); if (o) o.remove(); return; }
      var miss = PREP_NEED.filter(function (lb) { var f = box.querySelector('[aria-label="' + lb + '"]'); return f && !f.value.trim(); });
      var p = box.querySelector(":scope > .srx-missing");
      if (!miss.length) { if (p) p.remove(); return; }
      if (!p) { p = document.createElement("p"); p.className = "srx-missing"; box.appendChild(p); }
      var txt = "ناقص: " + miss.join("، ");
      if (p.textContent !== txt) p.textContent = txt;
    });
  }
  var prepTimer = null;
  document.addEventListener("input", function (e) { if (/^#weekprep/.test(location.hash) && e.target.closest && e.target.closest(".panel-page")) { clearTimeout(prepTimer); prepTimer = setTimeout(prepHints, 300); } });

  css.textContent += [
    ".srx-more{margin:8px 0}",
    ".srx-more>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 16px;border:1px solid var(--rule,#d5ddd9);border-radius:12px;background:var(--sheet,#fff);font-weight:700;color:var(--ink-soft,#52645f)}",
    ".srx-more>summary::-webkit-details-marker{display:none}",
    ".srx-more>summary::before{content:'';width:8px;height:8px;border:solid currentColor;border-width:0 0 2px 2px;transform:rotate(45deg);transition:transform .2s}",
    ".srx-more[open]>summary::before{transform:rotate(-45deg)}",
    ".srx-more[open]>summary{margin-bottom:10px}",
    ".srx-missing{margin:8px 0 0;padding:6px 10px;border-radius:8px;background:var(--warn-bg,#fff2d9);color:var(--warn,#9a5b00);font-size:13px;font-weight:700}"
  ].join("\n");

  /* ---------- 11) Team work: «أرسل عملي» / «استيراد ودمج» ----------
     Every device keeps its own data. To combine the staff's work without any server, each device
     logs which records ITS user changed and when (every write goes through B.db.doc(path)).
     «أرسل عملي» packs only those records with their times; «استيراد ودمج» merges each record by
     time: the newer side wins a conflict, lists keyed by id/name are unioned, newer deletions apply.
     So a teacher's stale copy of attendance can never overwrite the deputy's newer register.
     A snapshot is kept before every merge, with «تراجع عن آخر دمج». */
  var CHG_KEY = "sr-x-changes", importAt = null;
  var loadChg = function () { try { return JSON.parse(localStorage.getItem(CHG_KEY) || "{}") || {}; } catch (e) { return {}; } };
  var saveChg = function (c) { try { localStorage.setItem(CHG_KEY, JSON.stringify(c)); } catch (e) {} };
  function logChange(path, at, deleted) {
    var c = loadChg(); c[path] = { at: at || new Date().toISOString() }; if (deleted) c[path].del = 1; saveChg(c);
  }
  function wrapDb() {
    var B = SR("B"); if (!B || !B.db || B.db.__srx || typeof B.db.doc !== "function") return;
    var orig = B.db.doc.bind(B.db);
    B.db.doc = function (path) {
      var d = orig(path);
      if (d && typeof d.set === "function" && /^(extra|pages|committees|assign|reports|config)\//.test(path)) {
        var os = d.set.bind(d), od = d.delete && d.delete.bind(d);
        d.set = function (v) { if (locked()) { nag(); return Promise.resolve(); } logChange(path, importAt); return os(v); };
        if (od) d["delete"] = function () { if (locked()) { nag(); return Promise.resolve(); } logChange(path, importAt, true); return od(); };
      }
      return d;
    };
    B.db.__srx = 1;
  }
  setInterval(wrapDb, 1000); wrapDb();

  function readPath(path) {      // current value of a record, as the app keeps it in memory
    var B = SR("B") || {}, p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") return B.staff ? { list: B.staff } : undefined;
    if (path === "config/school") return B.settings;
    var map = { extra: B.extra, pages: B.overrides, committees: B.committees, assign: B.assign, reports: B.reports }[p[0]];
    return map ? map[k] : undefined;
  }
  function writeMemory(path, val) {
    var B = SR("B") || {}, p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") { B.staff = (val && val.list) || []; return; }
    if (path === "config/school") { B.settings = val; return; }
    var map = { extra: B.extra, pages: B.overrides, committees: B.committees, assign: B.assign, reports: B.reports }[p[0]];
    if (map) { if (val == null) delete map[k]; else map[k] = val; }
  }
  var who = function () { var Q = SR("Q"); return { name: (Q && Q("perfme", "")) || "", role: (Q && Q("hubrole", "")) || "" }; };
  var ROLE_AR = { principal: "قائد المدرسة", deputy: "الوكيل", teacher: "المعلم", counsel: "الموجه الطلابي", activity: "رائد النشاط", health: "الموجه الصحي", lab: "محضر المختبر", lrc: "أمين مصادر التعلم", all: "" };

  function sendWork() {
    var c = loadChg(), items = [];
    Object.keys(c).forEach(function (path) {
      var v = readPath(path);
      if (c[path].del) items.push({ path: path, at: c[path].at, del: 1 });
      else if (v !== undefined) items.push({ path: path, at: c[path].at, data: v });
    });
    var done = SR("ge") || {}, me = who();
    if (!items.length && !Object.keys(done).length) { toast("لا يوجد عمل مسجّل على هذا الجهاز بعد."); return; }
    var pack = { app: "school-records", kind: "sr-work", v: 1, at: new Date().toISOString(), from: me, school: ((SR("B") || {}).settings || {}).school || "", items: items, done: done };
    var name = "عمل " + (me.name || "منسوب") + (ROLE_AR[me.role] ? " (" + ROLE_AR[me.role] + ")" : "") + " - " + new Date().toISOString().slice(0, 10);
    saveFile(name, new Blob([JSON.stringify(pack)], { type: "application/json" }), "json");
    setOpt("lastsend", new Date().toISOString());
    renderTeam();
  }

  var SNAP_KEY = "sr-x-premerge";
  function snapshotNow(res) {       // full copy before a merge, in IndexedDB (localStorage may be too small)
    var B = SR("B") || {};
    var added = res ? res.changes.filter(function (p) { return readPath(p) === undefined; }) : [];   // records the merge creates
    var snap = { app: "school-records", v: 1, at: new Date().toISOString(), settings: B.settings, staff: B.staff, committees: B.committees, assign: B.assign, pages: B.overrides, reports: B.reports, extra: B.extra, done: SR("ge") || {}, chg: loadChg(), added: added };
    return idb("put", SNAP_KEY, JSON.stringify(snap));
  }
  function idb(op, key, val) {
    return new Promise(function (res, rej) {
      var rq = indexedDB.open("sr-x", 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("kv"); };
      rq.onerror = function () { rej(rq.error); };
      rq.onsuccess = function () {
        var tx = rq.result.transaction("kv", op === "get" ? "readonly" : "readwrite"), st = tx.objectStore("kv");
        var r = op === "get" ? st.get(key) : op === "del" ? st.delete(key) : st.put(val, key);
        tx.oncomplete = function () { res(r.result); }; tx.onerror = function () { rej(tx.error); };
      };
    });
  }

  function planMerge(packs) {     // decide, per record, what the merge would write
    var c = loadChg(), plan = {}, done = {};
    packs.forEach(function (pk) {
      (pk.items || []).forEach(function (it) {
        var cur = plan[it.path] || { at: (c[it.path] || {}).at || "", val: readPath(it.path), del: !!(c[it.path] || {}).del, from: [] };
        var newer = String(it.at) > String(cur.at);
        if (it.del) { if (newer) { cur.del = true; cur.val = undefined; cur.at = it.at; } }
        else if (cur.del) { if (newer) { cur.val = it.data; cur.del = false; cur.at = it.at; } }      // a newer local delete stays deleted
        else if (cur.val === undefined) { cur.val = it.data; if (newer) cur.at = it.at; }
        else { cur.val = newer ? mergeVal(cur.val, it.data) : mergeVal(it.data, cur.val); if (newer) cur.at = it.at; }
        cur.from.push(pk.from && pk.from.name || "");
        plan[it.path] = cur;
      });
      Object.keys(pk.done || {}).forEach(function (k) { if (pk.done[k]) done[k] = 1; });
    });
    var changes = Object.keys(plan).filter(function (path) {
      var before = readPath(path), p = plan[path];
      return p.del ? before !== undefined : JSON.stringify(before) !== JSON.stringify(p.val);
    });
    var ge = SR("ge") || {}, newDone = Object.keys(done).filter(function (k) { return !ge[k]; });
    return { plan: plan, changes: changes, newDone: newDone };
  }
  function applyMerge(res) {
    var B = SR("B"); if (!B || !B.db) return Promise.reject();
    var jobs = res.changes.map(function (path) {
      var p = res.plan[path];
      importAt = p.at;                       // keep the original edit time, so later sends stay correct
      var d = B.db.doc(path), w = p.del ? d["delete"]() : d.set(path === "config/staff" ? { list: (p.val && p.val.list) || [], at: p.at } : p.val);
      importAt = null;
      writeMemory(path, p.del ? null : p.val);
      return w;
    });
    var ge = SR("ge"); res.newDone.forEach(function (k) { ge[k] = 1; });
    try { SR("Xr")(); } catch (e) {}
    return Promise.all(jobs).then(function () { try { SR("xt")(); } catch (e) {} });
  }
  var LABEL = function (path) {
    var p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") return "قائمة المنسوبين";
    if (path === "config/school") return "بيانات المدرسة";
    if (p[0] === "committees") { var cm = (SR("B") || {}).committees || {}, F = SR("Ft") || {}; return "لجنة: " + ((cm[k] && cm[k].name) || (F[k] && F[k].name) || k); }
    if (p[0] === "pages") return "صفحة سجل معدّلة";
    if (p[0] === "assign") return "إسناد";
    if (p[0] === "reports") return "تقرير";
    if (/^att_/.test(k)) { var ym = k.slice(4).split("_"); return "الغياب والتأخر · " + (["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][+ym[1] - 1] || ym[1]) + " " + ym[0]; }
    return { students: "قائمة الطلاب", grades: "الدرجات", minutes: "محاضر الاجتماعات", duty: "جدول المناوبة", tt: "الجدول المدرسي", timetable: "الجدول المدرسي", evidence: "الشواهد", behavior: "السلوك", tasks: "التكليفات", visits: "الزيارات الصفية", board: "الإعلانات", lessons: "تحضير الدروس", hw: "الواجبات", points: "نقاط السلوك" }[k] || "بيانات: " + k;
  };
  function importWork() {
    var m = modal('<h2>📥 استيراد عمل الزملاء ودمجه</h2><p class="srx-sub">اختر ملفات «عمل …» التي أرسلها المنسوبون (يمكن اختيار عدة ملفات معًا). تُدمج في بيانات هذا الجهاز: في كل سجل يُعتمد التعديل الأحدث، وتُجمع القوائم دون حذف شيء. وتُحفظ نسخة من بيانات الجهاز قبل الدمج للتراجع عند الحاجة.</p>' +
      '<label class="srx-file"><b>ملفات العمل</b><input type="file" accept=".json,application/json" multiple id="srxWorkFiles"><small id="srxWorkInfo"></small></label>' +
      '<div class="srx-sum" id="srxWorkPlan" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxWorkGo" disabled>دمج</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var res = null, packs = [];
    m.el.querySelector("#srxWorkFiles").onchange = function (e) {
      var files = Array.prototype.slice.call(e.target.files || []);
      var info = m.el.querySelector("#srxWorkInfo"), planBox = m.el.querySelector("#srxWorkPlan"), go = m.el.querySelector("#srxWorkGo");
      res = null; go.disabled = true; planBox.hidden = true; info.textContent = "جارٍ القراءة…";
      Promise.all(files.map(function (f) { return f.text().then(function (t) { try { return JSON.parse(t); } catch (x) { return null; } }); })).then(function (list) {
        packs = list.filter(function (p) { return p && p.app === "school-records" && p.kind === "sr-work"; });
        var bad = list.length - packs.length;
        info.textContent = packs.map(function (p) { return "✓ " + (p.from && p.from.name || "منسوب") + (ROLE_AR[p.from && p.from.role] ? " (" + ROLE_AR[p.from.role] + ")" : "") + " · " + AR((p.items || []).length) + " سجلًا"; }).join("   ") +
          (bad ? "   ⚠️ " + AR(bad) + " ملف ليس ملف عمل من هذا الموقع" : "");
        if (!packs.length) return;
        res = planMerge(packs);
        var groups = {}; res.changes.forEach(function (p) { var l = LABEL(p); groups[l] = (groups[l] || 0) + 1; });
        var lines = Object.keys(groups).map(function (l) { return "• " + esc(l) + (groups[l] > 1 ? " (" + AR(groups[l]) + ")" : ""); });
        if (res.newDone.length) lines.push("• صفحات منجزة جديدة (" + AR(res.newDone.length) + ")");
        planBox.innerHTML = lines.length ? "<b>سيتغيّر على هذا الجهاز:</b><br>" + lines.join("<br>") : "<b>لا جديد:</b> كل ما في الملفات موجود على هذا الجهاز.";
        planBox.hidden = false; go.disabled = !lines.length;
      });
    };
    m.el.querySelector("#srxWorkGo").onclick = function () {
      if (!res) return;
      var go = this; go.disabled = true; go.textContent = "جارٍ الدمج…";
      snapshotNow(res).then(function () { return applyMerge(res); }).then(function () {
        setOpt("lastmerge", new Date().toISOString());
        toast("✓ دُمج عمل " + AR(packs.length) + (packs.length > 2 ? " منسوبين" : packs.length === 2 ? " منسوبَين" : " منسوب"));
        m.close(); renderTeam();
      }).catch(function () { go.textContent = "دمج"; go.disabled = false; toast("تعذّر الدمج؛ لم يتغيّر شيء على هذا الجهاز"); });
    };
  }
  function undoMerge() {
    idb("get", SNAP_KEY).then(function (s) {
      if (!s) { toast("لا توجد نسخة محفوظة قبل آخر دمج."); return; }
      if (!window.confirm("استرجاع بيانات هذا الجهاز كما كانت قبل آخر دمج؟")) return;
      var snap = JSON.parse(s), $m = SR("$m"), st = document.createElement("span"), B = SR("B");
      var file = new File([JSON.stringify(Object.assign({}, snap, { chg: undefined, added: undefined }))], "snap.json");
      var drop = (snap.added || []).map(function (path) { writeMemory(path, null); return B.db.doc(path)["delete"](); });   // remove what the merge added
      return Promise.all(drop).then(function () { return $m(file, st); }).then(function () {
        saveChg(snap.chg || {}); return idb("del", SNAP_KEY);
      }).then(function () { setOpt("lastmerge", ""); toast("✓ استُرجعت البيانات كما كانت قبل الدمج"); try { SR("xt")(); } catch (e) {} renderTeam(); });
    }).catch(function () { toast("تعذّر التراجع"); });
  }
  function fmtWhen(iso) { if (!iso) return ""; try { var O = SR("O"); return O(iso.slice(0, 10)); } catch (e) { return iso.slice(0, 10); } }
  function renderTeam() {
    var box = document.getElementById("srxTeam"); if (!box) return;
    var n = Object.keys(loadChg()).length, last = opt("lastsend", ""), lm = opt("lastmerge", "");
    box.querySelector("#srxTeamStat").textContent = "السجلات المعدّلة على هذا الجهاز: " + AR(n) + (last ? " · آخر إرسال " + fmtWhen(last) : " · لم يُرسَل العمل بعد");
    var u = box.querySelector("#srxUndoMerge"); if (u) u.hidden = !lm;
  }
  function teamCard() {
    return '<section class="card" id="srxTeam"><h2>👥 العمل الجماعي بين المنسوبين</h2>' +
      '<p class="status">يعمل كل منسوب على جهازه، ثم يرسل عمله إلى قائد المدرسة (أو من يجمع العمل) عبر حساب Microsoft Teams أو OneDrive الرسمي للمدرسة. يُرسَل ما عدّلتَه أنت فقط مع وقت كل تعديل، فلا تطغى نسخة قديمة على عمل زميل أحدث.</p>' +
      '<p class="status" id="srxTeamStat"></p>' +
      '<div class="row-actions"><button class="btn primary" type="button" id="srxSendWork">📤 أرسل عملي</button>' +
      '<button class="btn" type="button" id="srxImportWork">📥 استيراد عمل الزملاء ودمجه</button>' +
      '<button class="btn" type="button" id="srxUndoMerge" hidden>↩ تراجع عن آخر دمج</button></div>' +
      '<p class="status" style="font-size:13px">تنبيه: الحذف من داخل القوائم (مثل حذف طالب من قائمة) لا ينتقل بالدمج؛ احذفه من جهاز من يجمع العمل.</p></section>';
  }


  /* ---------- 12) Install as an app ---------- */
  var installEvt = null, SETUP_URL = "https://github.com/victorysaudi0-svg/school-sejelat/releases/latest";
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; });
  addEventListener("appinstalled", function () { installEvt = null; toast("✓ ثُبّت البرنامج، وتجده بين برامج جهازك"); var c = document.querySelector('[data-srx="install"]'); if (c) c.remove(); });
  function isInstalled() {
    return window.__srDesktop || (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  }
  function platform() {
    var u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return "ios";
    if (/Android/.test(u)) return "android";
    if (/Macintosh/.test(u)) return /Chrome|Edg\//.test(u) ? "chromium" : "mac";
    return "chromium";
  }
  var STEPS = {
    ios: ["افتح الموقع في Safari.", "اضغط زر المشاركة ⬆️ أسفل الشاشة.", "اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»."],
    android: ["افتح الموقع في Chrome.", "اضغط القائمة ⋮ أعلى الشاشة.", "اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»."],
    mac: ["من شريط القوائم في Safari افتح «ملف».", "اختر «إضافة إلى Dock» ثم «إضافة».", "يظهر البرنامج في الـDock وفي مجلد التطبيقات."],
    chromium: ["في Edge أو Chrome اضغط أيقونة التثبيت ⊕ في آخر شريط العنوان.", "أو من القائمة ⋯ اختر «التطبيقات» ثم «تثبيت هذا الموقع كتطبيق».", "يظهر البرنامج في قائمة ابدأ وعلى سطح المكتب."]
  };
  function openInstall() {
    if (installEvt) {
      var ev = installEvt; installEvt = null;
      ev.prompt(); (ev.userChoice || Promise.resolve({})).then(function (r) { if (r.outcome !== "accepted") installEvt = ev; });
      return;
    }
    var pf = platform(), desk = pf === "chromium" || pf === "mac";
    var m = modal('<h2>💻 تثبيت البرنامج على جهازك</h2><p class="srx-sub">بعد التثبيت يفتح البرنامج من أيقونة على جهازك في نافذة مستقلة، ويعمل دون إنترنت، ويتحدّث وحده. بياناتك تبقى كما هي.</p>' +
      '<ol class="srx-steps">' + STEPS[pf].map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>" +
      (desk ? '<p class="srx-sub">إن طلبت تقنية المدرسة ملف تثبيت (setup) لويندوز أو ماك، فهو متاح للتنزيل. البيانات في البرنامج المثبَّت بالملف منفصلة عن بيانات المتصفح، فانقلها بالنسخة الاحتياطية.</p>' : "") +
      '<div class="srx-row">' + (desk ? '<a class="srx-btn" href="' + SETUP_URL + '" target="_blank" rel="noopener">⬇ ملف التثبيت (setup)</a>' : "") + '<button class="srx-btn pri" data-close>تم</button></div>');
    return m;
  }


  /* ---------- 13) Trial and subscription (no server) ----------
     30-day trial from first use on this device, then the school enters an activation code.
     A code is "SR1.<payload>.<signature>": payload "v1|school|expiry|plan|issued", signed (ECDSA P-256)
     with a private key only the owner holds; the site checks it with the public key below, offline.
     A code works on every device of the school named in it. Without a valid code the site is read-only:
     records stay visible and the backup can still be downloaded. */
  var LIC_PUB = {"key_ops":["verify"],"ext":true,"kty":"EC","x":"96ALPdgBt4q9jziB600rEcOdBzeQ4ubjJivGDFd7gPM","y":"FPBDunYZk7xqo2GyYB231KK2Ld2-WY3T-Icienb2lks","crv":"P-256"}, TRIAL_DAYS = 30, DAY = 864e5;
  var licState = { mode: "trial", days: TRIAL_DAYS }, licInfo = null;
  function licGet(k) { try { return localStorage.getItem("sr-x-lic-" + k) || ""; } catch (e) { return ""; } }
  function licSet(k, v) { try { localStorage.setItem("sr-x-lic-" + k, v); } catch (e) {} idb("put", "lic-" + k, v).catch(function () {}); }
  function normName(s) {
    return String(s || "").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/[^ء-يa-z0-9]/gi, "").toLowerCase();
  }
  function ub64(t) { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; var b = atob(t), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function verifyCode(code) {
    var m = /^SR1\.([\w-]+)\.([\w-]+)$/.exec(String(code || "").replace(/\s+/g, ""));
    if (!m || !window.crypto || !crypto.subtle) return Promise.resolve(null);
    var data, sig; try { data = ub64(m[1]); sig = ub64(m[2]); } catch (e) { return Promise.resolve(null); }
    return crypto.subtle.importKey("jwk", LIC_PUB, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"])
      .then(function (k) { return crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, k, sig, data); })
      .then(function (ok) {
        if (!ok) return null;
        var f = new TextDecoder().decode(data).split("|");
        return f[0] === "v1" ? { school: f[1], exp: f[2], plan: f[3], issued: f[4], code: m[0] } : null;
      }).catch(function () { return null; });
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function schoolName() { var B = SR("B"); return (B && B.settings && B.settings.school) || ""; }
  /* Never let the clock go backwards: remember the latest date seen. */
  function nowDay() {
    var t = todayISO(), seen = licGet("seen");
    if (seen && seen > t) t = seen; else licSet("seen", t);
    return t;
  }
  function licCompute() {
    var now = nowDay(), first = licGet("first");
    if (!first) { first = now; licSet("first", first); }
    if (licInfo) {
      var same = normName(licInfo.school) === normName(schoolName());
      if (same && licInfo.exp >= now) { licState = { mode: "active", info: licInfo, days: Math.round((Date.parse(licInfo.exp) - Date.parse(now)) / DAY) }; return; }
      licState = { mode: "locked", why: same ? "expired" : "school", info: licInfo }; return;
    }
    var left = TRIAL_DAYS - Math.floor((Date.parse(now) - Date.parse(first)) / DAY);
    licState = left > 0 ? { mode: "trial", days: left } : { mode: "locked", why: "trial" };
  }
  function locked() { return licState.mode === "locked"; }
  function licLoad() {
    /* The trial start is the earliest date kept in either store, so clearing one does not restart it. */
    return Promise.all(["first", "seen", "code"].map(function (k) { return idb("get", "lic-" + k).catch(function () { return ""; }); })).then(function (v) {
      if (v[0] && (!licGet("first") || v[0] < licGet("first"))) licSet("first", v[0]);
      if (v[1] && v[1] > licGet("seen")) licSet("seen", v[1]);
      if (v[2] && !licGet("code")) licSet("code", v[2]);
      return licGet("code") ? verifyCode(licGet("code")) : null;
    }).then(function (info) { licInfo = info; licCompute(); licPaint(); });
  }
  function ownerWa() { var a = document.getElementById("waLink"), m = a && /wa\.me\/(\d{9,})/.exec(a.href); return m ? m[1] : ""; }
  function fmtDay(iso) { try { return SR("O")(iso); } catch (e) { return iso; } }
  function licText() {
    var st = licState;
    if (st.mode === "active") return "الاشتراك مفعّل لمدرسة «" + st.info.school + "» حتى " + fmtDay(st.info.exp) + (st.days <= 14 ? " · بقي " + AR(st.days) + " يومًا" : "");
    if (st.mode === "trial") return "الفترة التجريبية المجانية: بقي " + AR(st.days) + (st.days === 1 ? " يوم" : st.days === 2 ? " يومان" : st.days <= 10 ? " أيام" : " يومًا");
    if (st.why === "school") return "رمز الاشتراك لمدرسة «" + st.info.school + "»، واسم المدرسة في «بيانات المدرسة» مختلف. البرنامج للاطلاع فقط.";
    if (st.why === "expired") return "انتهى الاشتراك في " + fmtDay(st.info.exp) + ". البرنامج للاطلاع فقط حتى التجديد.";
    return "انتهت الفترة التجريبية. البرنامج للاطلاع فقط حتى تفعيل الاشتراك.";
  }
  function licPaint() {
    document.body.classList.toggle("srx-locked", locked());
    var bar = document.getElementById("srxLicBar"), show = locked() || licState.mode === "trial" || licState.days <= 14;
    if (!show) { if (bar) bar.remove(); }
    else {
      if (!bar) { bar = document.createElement("div"); bar.id = "srxLicBar"; bar.setAttribute("role", "status"); document.body.insertBefore(bar, document.body.firstChild); }
      bar.className = "srx-licbar" + (locked() ? " is-locked" : "");
      bar.innerHTML = "<span>" + esc(licText()) + '</span><button type="button" data-srx="lic">' + (licState.mode === "active" ? "تجديد" : "تفعيل الاشتراك") + "</button>";
    }
    var st = document.getElementById("srxLicStat"); if (st) st.textContent = licText();
  }
  function openLicense() {
    var sn = schoolName(), wa = ownerWa();
    var msg = "السلام عليكم، أرغب في الاشتراك في برنامج «السجلات المدرسية» لفصل دراسي.\nاسم المدرسة: " + (sn || "……") + "\nالمدينة: ……";
    var m = modal('<h2>🔑 الاشتراك والتفعيل</h2><p class="srx-sub" id="srxLicMsg">' + esc(licText()) + "</p>" +
      '<p class="srx-sub">الاشتراك لكل مدرسة لا لكل جهاز: رمز واحد يُفعِّل البرنامج على أجهزة القائد والوكيل والمعلمين جميعًا. يرتبط الرمز باسم المدرسة' +
      (sn ? " «<b>" + esc(sn) + "</b>»" : "") + ' كما هو في «بيانات المدرسة».</p>' +
      (sn ? "" : '<p class="srx-sub" style="color:#a3402e">اكتب اسم مدرستك أولًا في «بيانات المدرسة»، ثم اطلب الرمز.</p>') +
      '<label class="srx-file"><b>رمز التفعيل</b><input type="text" id="srxLicCode" dir="ltr" autocomplete="off" spellcheck="false" placeholder="SR1.…"><small id="srxLicErr"></small></label>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxLicGo">تفعيل</button>' +
      '<a class="srx-btn" target="_blank" rel="noopener" href="https://wa.me/' + wa + "?text=" + encodeURIComponent(msg) + '">💬 طلب رمز عبر واتساب</a>' +
      '<button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxLicGo").onclick = function () {
      var code = m.el.querySelector("#srxLicCode").value, err = m.el.querySelector("#srxLicErr");
      err.textContent = "جارٍ التحقق…";
      verifyCode(code).then(function (info) {
        if (!info) { err.textContent = "⚠️ الرمز غير صحيح. انسخه كاملًا كما وصلك."; return; }
        if (normName(info.school) !== normName(schoolName())) { err.textContent = "⚠️ هذا الرمز لمدرسة «" + info.school + "». اكتب اسم المدرسة نفسه في «بيانات المدرسة» ثم أعد المحاولة."; return; }
        if (info.exp < nowDay()) { err.textContent = "⚠️ انتهت صلاحية هذا الرمز في " + fmtDay(info.exp) + "."; return; }
        licSet("code", info.code); licInfo = info; licCompute(); licPaint();
        m.el.querySelector("#srxLicMsg").textContent = licText(); err.textContent = "✓ فُعّل الاشتراك، شكرًا لك";
        toast("✓ فُعّل الاشتراك حتى " + fmtDay(info.exp));
      });
    };
    return m;
  }
  /* Read-only mode: navigation, reading and downloading the backup stay allowed; editing, printing and exports do not. */
  function licAllowed(el) {
    if (el.closest(".srx-ov, #srxLicBar")) return true;
    if (el.closest("a[href]") && !el.closest("a[download], a[data-srx]")) return true;
    if (el.closest('[data-srx="lic"], [data-srx="install"], [data-srx="update"]')) return true;
    if (el.closest("[data-srx-free], #srxFav, .srx-task")) return true;
    if (el.closest("nav, [role=tablist], .tabs, .tabs2, .srx-speakers")) return true;
    if (el.closest('input[type="search"]')) return true;
    var b = el.closest("button"); if (b && /إعدادات القراءة|التنبيهات|القائمة|إغلاق|السابق|التالي|نزّل نسخة|تنزيل نسخة|تنزيل النسخة/.test((b.getAttribute("aria-label") || "") + b.textContent)) return true;
    return false;
  }
  var lastNag = 0;
  function nag() { var t = Date.now(); if (t - lastNag > 4000) { lastNag = t; toast("البرنامج للاطلاع فقط — فعّل الاشتراك للتعديل والطباعة"); } }
  function guard(e) {
    if (!locked()) return;
    var el = e.target && e.target.closest ? e.target : null; if (!el) return;
    if (e.type === "click") {
      if (licAllowed(el)) return;
      if (!el.closest("button, input, select, textarea, label, [contenteditable], [role=button], [onclick], .att, td, a")) return;
    } else if (el.closest('.srx-ov, input[type="search"]')) return;
    e.preventDefault(); e.stopImmediatePropagation(); nag();
  }
  ["click", "beforeinput", "paste", "drop", "change"].forEach(function (t) { document.addEventListener(t, guard, true); });
  addEventListener("keydown", function (e) { if (locked() && (e.ctrlKey || e.metaKey) && /^p$/i.test(e.key)) { e.preventDefault(); nag(); } }, true);
  setInterval(function () { var was = licState.mode; licCompute(); if (licState.mode !== was) licPaint(); }, 60000);
  licLoad();


  /* ---------- 14) Desktop app: check for a newer version (only when asked) ---------- */
  function openUpdate() {
    var A = window.__srApp; if (!A) return;
    var m = modal('<h2>🔄 تحديث البرنامج</h2><p class="srx-sub" id="srxUpdMsg">جارٍ التحقق من وجود إصدار أحدث…</p><div class="srx-row" id="srxUpdRow"><button class="srx-btn" data-close>إغلاق</button></div>');
    A.checkUpdate().then(function (r) {
      var msg = m.el.querySelector("#srxUpdMsg"), row = m.el.querySelector("#srxUpdRow");
      if (!r || !r.ok) {
        msg.textContent = "تعذّر التحقق من وجود تحديث. تأكد من اتصال الجهاز بالإنترنت، أو افتح صفحة التنزيل مباشرة." + (r ? " (إصدارك الحالي " + r.current + ")" : "");
      } else if (r.available) {
        msg.innerHTML = "يوجد إصدار جديد <b>" + esc(r.latest) + "</b>، وإصدارك الحالي " + esc(r.current) + ".<br>نزّل ملف التثبيت الجديد وثبّته فوق القديم، وتبقى بياناتك كما هي. يُستحسن تنزيل نسخة احتياطية قبل التحديث.";
      } else { msg.textContent = "لديك أحدث إصدار (" + r.current + ")."; return; }
      row.insertAdjacentHTML("afterbegin", '<button class="srx-btn pri" id="srxUpdGo">' + (r && r.ok ? "⬇ تنزيل التحديث" : "فتح صفحة التنزيل") + "</button>");
      row.querySelector("#srxUpdGo").onclick = function () { A.openDownload(r.url); };
    });
  }


  /* ---------- 15) Workspace: favourites, recent pages, task tiles, task search, Ctrl K, phone tab bar ---------- */
  var FAV_KEY = "sr-x-fav", REC_KEY = "sr-x-recent";
  function jget(k) { try { return JSON.parse(localStorage.getItem(k) || "[]") || []; } catch (e) { return []; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function baseHash() { var m = /^#[\w-]+/.exec(location.hash || ""); return m ? m[0] : ""; }
  function pageTitle() {
    var t = document.title || "";
    if (/^#r-/.test(location.hash)) t = t.split(" · ").pop();   /* records: "page · record" → the record's name */
    else { var h = document.querySelector(".panel-page > header h1, .panel-page h1"); if (h && h.textContent.trim()) t = h.textContent; }
    return t.replace(/\s+/g, " ").trim().slice(0, 70);
  }
  var NOT_PAGES = /^#(find|tools|backup|mypin)$/;
  function trackRecent() {   /* only the service's own name is kept, never page content (e.g. a student's name) */
    var h = baseHash(); if (!h || NOT_PAGES.test(h) || /^#hub/.test(h)) return;
    var x = byHash(h); if (!x) return;
    var r = jget(REC_KEY).filter(function (y) { return y.h !== h; });
    r.unshift({ h: h, t: x.t, at: Date.now() }); jset(REC_KEY, r.slice(0, 12));
  }
  function isFav(h) { return jget(FAV_KEY).some(function (x) { return x.h === h; }); }
  function toggleFav() { var h = baseHash(); if (h) setFav(h, !isFav(h)); }
  function paintFav() {
    var b = document.getElementById("srxFav"); if (!b) return;
    var on = isFav(baseHash());
    b.textContent = on ? "★ في المفضلة" : "☆ أضف إلى المفضلة"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("on", on);
  }
  function favButton() {
    var h = baseHash(); if (!h || NOT_PAGES.test(h) || document.getElementById("srxFav")) return;
    var host = /^#r-/.test(h) ? document.querySelector(".paper .ph .tools") : document.querySelector(".panel-page > header");
    if (!host) return;
    host.insertAdjacentHTML("beforeend", '<button type="button" class="btn srx-favbtn" id="srxFav"></button>');
    paintFav();
  }
  function ago(t) {
    var m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return "الآن"; if (m < 60) return "قبل " + AR(m) + " د";
    var h = Math.round(m / 60); if (h < 24) return "قبل " + AR(h) + " س";
    var d = Math.round(h / 24); return d === 1 ? "أمس" : "قبل " + AR(d) + " أيام";
  }
  /* Task search: "أريد إعداد اجتماع" finds the meetings tools even when no page contains the whole phrase. */
  var TOOLS = [
    ["#minutes", "محاضر الاجتماعات", "اجتماع اجتماعات محضر محاضر جدول اعمال"], ["#cover", "جدول الانتظار وحصص الانتظار", "انتظار احتياط بديل حصه غياب معلم"],
    ["#duty", "جدول المناوبة والإشراف", "مناوبه اشراف فسحه"], ["#timetable", "الجدول المدرسي", "جدول حصص توزيع حصص نصاب"],
    ["#periods", "توقيت الحصص", "توقيت جرس وقت"], ["#certs", "شهادات الشكر والتقدير", "شكر تقدير شهاده تكريم"],
    ["#stucert", "شهادات تفوق الطلاب", "تفوق شهاده طالب طلاب"], ["#letters", "مولّد القرارات والخطابات", "قرار خطاب تكليف تعميم"],
    ["#attendance", "الحضور والغياب", "غياب حضور تاخر طلاب"], ["#staffatt", "حضور الموظفين وإجازاتهم", "غياب موظف موظفين اجازه معلمين"],
    ["#behavior", "المخالفات السلوكية", "سلوك مخالفه انضباط"], ["#points", "نقاط السلوك الإيجابي", "نقاط سلوك ايجابي تحفيز"],
    ["#exams", "لجان الاختبارات وأرقام الجلوس", "اختبار اختبارات لجان جلوس ارقام"], ["#examwork", "أعمال الاختبارات", "اختبار اختبارات اعمال ملاحظين"],
    ["#testgen", "مولّد الاختبارات وأوراق العمل", "اختبار اسئله ورقه عمل"], ["#grades", "سجل الدرجات", "درجات رصد درجه"],
    ["#messages", "التواصل مع أولياء الأمور", "ولي امر اولياء رساله تواصل واتساب"], ["#pmeet", "استدعاء ولي الأمر ولقاءاته", "استدعاء ولي امر لقاء"],
    ["#visitfile", "ملف الزيارة الإشرافية", "زياره مشرف اشرافيه"], ["#svisit", "الزيارات الإشرافية للمعلمين", "زياره صفيه معلم تقييم"],
    ["#portfolio", "ملف الإنجاز", "انجاز ملف شواهد"], ["#evidence", "مكتبة الشواهد", "شواهد شاهد صور"],
    ["#reports", "تحليل التقارير", "تقرير تقارير تحليل"], ["#kpi", "مؤشرات الأداء المدرسي", "مؤشر مؤشرات اداء"],
    ["#monthly", "التقرير الشهري التلقائي", "تقرير شهري"], ["#students", "الطلاب والفصول", "طلاب فصول استيراد نور"],
    ["#backup", "النسخة الاحتياطية", "نسخه احتياطيه حفظ استرجاع نقل انقل جهاز اخر جديد بيانات"], ["#committees", "اللجان والفرق", "لجنه لجان فريق تشكيل"],
    ["#weekprep", "تحضير الدروس", "تحضير درس دروس"], ["#radio", "مولّد الإذاعة المدرسية", "اذاعه"], ["#morning", "صباح المدير", "صباح يوم ملخص"],
    ["#calendar", "تقويم المهام المدرسية", "تقويم مهام خطه"], ["#newsletter", "النشرة الأسبوعية", "نشره"], ["#safety", "الأمن والسلامة المدرسية", "امن سلامه اخلاء"],
    ["#budget", "الميزانية التشغيلية", "ميزانيه صندوق مصروفات"], ["#permits", "سجل الاستئذان والزوار", "استئذان زوار"],
    ["#tasks", "التكليفات والمتابعة", "تكليف تكليفات مهام متابعه"], ["#help", "ابدأ هنا والأسئلة الشائعة", "مساعده شرح طريقه"],
    ["#school-info", "بيانات المدرسة", "بيانات مدرسه شعار مدير"], ["#plan", "متابعة الخطة التشغيلية", "خطه تشغيليه"],
    ["#remedial", "الخطط العلاجية", "علاجيه ضعف متعثر"], ["#risk", "الإنذار المبكر للطلاب المتعثرين", "متعثر انذار ضعف"],
    ["#counsel", "سجل الموجه الطلابي", "موجه مرشد توجيه ارشاد"], ["#yearend", "إغلاق العام الدراسي", "نهايه عام اغلاق"]
  ];
  var STOP = " اريد ابي ابغى ابغا ودي كيف ممكن احتاج لو سمحت انشاء انشئ اعداد اعد اسوي سوي عمل اعمل طباعه اطبع طبع تجهيز جهز كتابه اكتب اضافه اضف ابحث ابحث عن وين اين ملف نموذج صفحه جديد جديده في من على الى عن مع او و ";
  function stem(w) {
    w = w.replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    w = w.replace(/^(وال|بال|كال|فال|لل|ال)/, "");
    if (w.length > 4) w = w.replace(/(ي|ك|نا)$/, "");   /* بياناتي → بيانات */
    if (w.length > 4) w = w.replace(/(ات|ين|ون|يه|ها)$/, "");
    return w;
  }
  function taskMatches(q) {
    var words = String(q || "").split(/[\s،,.؟?!«»"]+/).map(function (w) { return w.replace(/[ً-ٟـ]/g, ""); })
      .filter(function (w) { return w && STOP.indexOf(" " + stem(w) + " ") < 0 && STOP.indexOf(" " + w + " ") < 0; }).map(stem).filter(function (w) { return w.length >= 3; });
    if (!words.length) return [];
    var scored = TOOLS.map(function (t) {
      var hay = (t[1] + " " + t[2]).split(/\s+/).map(stem), s = 0;
      words.forEach(function (w) { if (hay.some(function (h) { return h === w || (w.length >= 4 && (h.indexOf(w) === 0 || w.indexOf(h) === 0) && h.length >= 3); })) s++; });
      return [s, t];
    }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; });
    var best = scored.length ? scored[0][0] : 0;   /* when one service matches more words, show only the best matches */
    return scored.filter(function (x) { return best === 1 || x[0] === best; }).slice(0, 6).map(function (x) { return x[1]; });
  }
  function findSuggest() {
    if (!/^#find/.test(location.hash)) return;
    var v = document.querySelector("main#view > .wrap") || document.querySelector("main#view"), q = (document.getElementById("q") || {}).value || "";
    if (!v) return;
    var box = document.getElementById("srxTask");
    if (box && box.getAttribute("data-q") === q) return;
    if (box) box.remove();
    var m = taskMatches(q); if (!m.length) return;
    v.insertAdjacentHTML("afterbegin", '<section class="srx-task" id="srxTask" data-q="' + esc(q) + '"><h2>🎯 خدمات تناسب ما تبحث عنه</h2><div>' +
      m.map(function (t) { return '<a href="' + t[0] + '">' + esc(t[1]) + "</a>"; }).join("") + "</div></section>");
  }

  document.addEventListener("click", function (e) { if (e.target.closest("#srxFav")) toggleFav(); });

  var recTimer;
  addEventListener("hashchange", function () { clearTimeout(recTimer); recTimer = setTimeout(trackRecent, 900); });
  setTimeout(function () { trackRecent(); }, 1500);

  /* ---- 17) السجلات والنماذج: the school's original PDF files as fixed templates with a fill layer ----
     Routes: #pdf (domains, favourites, search) · #pdf/<file> (pages) · #pdf/<file>/<page> (viewer + fill + field editor).
     The PDFs in pdf/ are never changed; pdf/simple/ holds copies with the text redrawn in a simple font (shown, filled, exported). pdf/manifest.json (tools/pdf-analyze) gives each page's size and its
     detected fields as [x, y, w, h, type] in PDF points from the top-left corner.
     Everything entered is kept on this device only, in IndexedDB "sr-pdfrec":
       vals  "<year>|<copy>|<file>|<page>" → { v: { <field key>: value }, t }      field key = manifest index, or "a<n>" for added fields
       meta  "copies|<year>|<file>|<page>" → { x: [{ c, name }], t } · "st|<year>|<copy>|<file>|<page>" → { x: "draft"|"done"|"arch", t }
             "fav" → { x: ["<file>/<page>", …], t } · "lib" → { x: [{ id, kind, name, src }], t }   (signatures and stamps)
       tpl   "<file>|<page>" → { add: { a1: [x,y,w,h,type] }, mod: { "3": […] }, del: ["5"], seq, t }   (field corrections)
     Field types: t text in a cell · d text on a dotted line · m multi-line · dt date cell · c tick box · sig signature ·
                  img stamp or picture · num / att / date letterhead number, attachments, date. */
  var PDF_FILES = [
    ["admin", "مجال الإدارة المدرسية", 260, "lead"],
    ["environment", "مجال البيئة المدرسية", 75, "safety"],
    ["teaching", "مجال التعليم والتعلم", 72, "teach"],
    ["outcomes", "مجال نواتج التعلم", 12, "kpi"],
    ["support", "سجلات ونماذج مساندة", 44, "wand"],
    ["procedures", "سجلات ونماذج الدليل الإجرائي", 95, "guide"],
    ["distance", "مهام المدرسة في التعليم عن بعد", 11, "screen"]
  ];
  var PAGES = ["صفحة واحدة", "صفحتين", "صفحات", "صفحة"], COPIES = ["نسخة واحدة", "نسختان", "نسخ", "نسخة"];
  var PR_TYPES = [["t", "نص في خلية"], ["d", "نص على سطر"], ["m", "نص متعدد الأسطر"], ["dt", "تاريخ"], ["c", "مربع اختيار"], ["sig", "توقيع"], ["img", "ختم أو صورة"]];
  var PR_ST = { "": "لم تبدأ", fill: "قيد التعبئة", draft: "مسودة", done: "مكتمل", arch: "مؤرشف" };
  function prFile(id) { for (var i = 0; i < PDF_FILES.length; i++) if (PDF_FILES[i][0] === id) return PDF_FILES[i]; return null; }
  function prUrl(p) { return new URL(p, document.baseURI).href; }
  function prDigits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }

  var prMan = null, prJs = null, prLib = null, prBytes = {}, prDocs = {};
  function prManifest() {
    if (!prMan) prMan = fetch(prUrl("pdf/manifest.json")).then(function (r) { if (!r.ok) throw new Error("manifest"); return r.json(); })
      .then(function (m) { var o = {}; m.files.forEach(function (f) { o[f.id] = f; }); return o; })
      .catch(function (e) { prMan = null; throw e; });
    return prMan;
  }
  function prPdfjs() {
    if (!prJs) prJs = import(prUrl("vendor/pdfjs-4.10.38/pdf.min.mjs")).then(function (m) {
      m.GlobalWorkerOptions.workerSrc = prUrl("vendor/pdfjs-4.10.38/pdf.worker.min.mjs"); return m;
    }).catch(function (e) { prJs = null; throw e; });
    return prJs;
  }
  function prPdfLib() {
    if (!prLib) prLib = window.PDFLib ? Promise.resolve(window.PDFLib) : new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = prUrl("vendor/pdf-lib-1.17.1/pdf-lib.min.js");
      s.onload = function () { ok(window.PDFLib); }; s.onerror = function () { prLib = null; no(new Error("pdf-lib")); };
      document.head.appendChild(s);
    });
    return prLib;
  }
  /* the file's pages in the simple font (pdf/simple/, same layout) when there is one; orig = the untouched original */
  function prGetBytes(id, orig) {
    var k = id + (orig ? "|o" : "");
    /* a simple copy is rebuilt when its text is corrected: ?v=<its hash> makes the offline cache take the new one */
    if (!prBytes[k]) prBytes[k] = prManifest().then(function (m) { var f = m[id];
      return fetch(prUrl(!orig && f.simple ? f.simple + "?v=" + String(f.simple_sha256 || "").slice(0, 10) : f.file)); })
      .then(function (r) { if (!r.ok) throw new Error("pdf"); return r.arrayBuffer(); })
      .catch(function (e) { delete prBytes[k]; throw e; });
    return prBytes[k];
  }
  function prDoc(id) {
    if (!prDocs[id]) prDocs[id] = Promise.all([prPdfjs(), prGetBytes(id)]).then(function (a) {
      return a[0].getDocument({ data: new Uint8Array(a[1].slice(0)), isEvalSupported: false }).promise;
    }).catch(function (e) { delete prDocs[id]; throw e; });
    return prDocs[id];
  }

  /* ---- storage ---- */
  var prDbP = null;
  function prDb() {
    if (!prDbP) prDbP = new Promise(function (ok, no) {
      var q = indexedDB.open("sr-pdfrec", 2);   /* v1 had "vals" only; v2 adds stores and keeps everything in "vals" */
      q.onupgradeneeded = function () { var d = q.result; ["vals", "meta", "tpl"].forEach(function (n) { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n); }); };
      q.onsuccess = function () { ok(q.result); }; q.onerror = function () { prDbP = null; no(q.error); };
    });
    return prDbP;
  }
  function prTx(store, mode, fn) {
    return prDb().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction(store, mode), s = t.objectStore(store), out = fn(s);
        t.oncomplete = function () { ok(out && "result" in out ? out.result : out); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  function prGet(store, k) { return prTx(store, "readonly", function (s) { return s.get(k); }); }
  function prPut(store, k, val) { return prTx(store, "readwrite", function (s) { if (val == null) s.delete(k); else s.put(val, k); }); }
  function prMeta(k, d) { return prGet("meta", k).then(function (r) { return r && r.x != null ? r.x : d; }); }
  function prSetMeta(k, x) { return prPut("meta", k, x == null ? null : { x: x, t: Date.now() }); }
  function prAllOf(store) {   /* [{ k, r }] */
    return prTx(store, "readonly", function (s) {
      var out = []; s.openCursor().onsuccess = function (e) { var c = e.target.result; if (c) { out.push({ k: c.key, r: c.value }); c.continue(); } };
      return { get result() { return out; } };
    });
  }
  function prYear() { var y = prDigits(((SR("B") || {}).settings || {}).year || "").replace(/\D/g, ""); return y || "0"; }
  function prKey(id, n, c) { return prYear() + "|" + (c || "1") + "|" + id + "|" + n; }
  function prLoad(id, n, c) { return prGet("vals", prKey(id, n, c)).then(function (r) { return (r && r.v) || {}; }); }
  function prSave(id, n, c, v) { return prPut("vals", prKey(id, n, c), prFilled(v) ? { v: v, t: Date.now() } : null); }
  function prFilled(v) { var n = 0; for (var i in v) if (v[i] !== "" && v[i] !== false && v[i] != null) n++; return n; }
  function prCopies(id, n) { return prMeta("copies|" + prYear() + "|" + id + "|" + n, null).then(function (x) { return x && x.length ? x : [{ c: "1", name: "" }]; }); }
  function prCopyName(cp) { return cp.name || "النسخة " + AR(cp.c); }
  function prTpl(id, n) { return prGet("tpl", id + "|" + n).then(function (r) { return r || null; }); }
  /* the page's fields after the user's corrections: [{ k, r: [x,y,w,h,type] }] */
  function prFields(p, tpl) {
    var out = [], del = {};
    tpl = tpl || {};
    (tpl.del || []).forEach(function (k) { del[k] = 1; });
    p.fields.forEach(function (r, i) { var k = String(i); if (!del[k]) out.push({ k: k, r: (tpl.mod && tpl.mod[k]) || r }); });
    Object.keys(tpl.add || {}).forEach(function (k) { out.push({ k: k, r: tpl.add[k] }); });
    return out;
  }
  /* page summary for lists: { st, copies, data } over every copy of this year */
  function prSummary() {
    var y = prYear() + "|";
    return Promise.all([prAllOf("vals"), prAllOf("meta")]).then(function (a) {
      var S = {};
      var get = function (id, n) { var k = id + "/" + n; return S[k] || (S[k] = { st: "", copies: 1, data: 0, txt: [] }); };
      a[0].forEach(function (x) { if (x.k.indexOf(y) !== 0) return; var p = x.k.split("|"), s = get(p[2], p[3]); if (prFilled(x.r.v)) { s.data++; if (!s.st) s.st = "fill"; } });
      var rank = { "": 0, draft: 1, fill: 2, done: 3, arch: 4 };
      a[1].forEach(function (x) {
        var p = x.k.split("|"), v = x.r && x.r.x;
        if (p[0] === "copies" && p[1] + "|" === y) get(p[2], p[3]).copies = (v || []).length || 1;
        if (p[0] === "st" && p[1] + "|" === y) { var s = get(p[3], p[4]); if (rank[v] > rank[s.st]) s.st = v; }
      });
      return S;
    });
  }

  /* ---- letterhead: official, and never the school named in the original files. The school line reads «مدرسة ......» and
     the administration line «الإدارة العامة للتعليم بمنطقة ......»; both are filled in automatically from «بيانات المدرسة»
     when it is set (on screen, in the filled copy and in the blank copy with school data). The plain blank copy keeps the dots. */
  var PR_HEAD = { school: "مدرسة ......", region: "الإدارة العامة للتعليم بمنطقة ......" };
  function prHead(withSchool) {
    if (!withSchool) return PR_HEAD;
    var st = (SR("B") || {}).settings || {}, sc = schoolName(), ad = String(st.admin || "").trim();
    if (/\.{3,}|…|\(مثال\)/.test(ad)) ad = "";
    return { school: sc || PR_HEAD.school, region: ad || PR_HEAD.region };
  }

  /* ---- routing ---- */
  var prSt = { zoom: 0, show: true, filter: "all", copyOf: {} };
  function prRoute() { var m = /^#pdf(?:\/(\w+)(?:\/(\d+))?)?$/.exec(location.hash || ""); return m ? { id: m[1] || "", n: m[2] ? +m[2] : 0 } : null; }
  function pdfPage(force) {
    var r = prRoute(); if (!r) return;
    var v = document.querySelector("main#view"); if (!v) return;
    var key = r.id + "/" + r.n, cur = document.getElementById("srxPdf");
    if (cur && cur.getAttribute("data-r") === key && !force) return;
    if (r.id && !prFile(r.id)) { location.hash = "#pdf"; return; }
    var f = r.id && prFile(r.id);
    if (r.n && (r.n < 1 || r.n > f[2])) { location.hash = "#pdf/" + r.id; return; }
    if (PV) { prFlush(PV); PV = null; }
    v.innerHTML = '<div class="wrap srx-page srp" id="srxPdf" data-r="' + key + '"></div>';
    var box = document.getElementById("srxPdf");
    if (!r.id) prIndex(box); else if (!r.n) prPages(box, f); else prViewer(box, f, r.n);
    if (typeof paintShell === "function") paintShell();
    if (!force) scrollTo(0, 0);
  }
  function prThumbHTML(id, n, o, label) {
    return '<a class="srp-th" href="#pdf/' + id + "/" + n + '" data-pn="' + n + '"><span class="srp-thc' + (o === "L" ? " l" : "") + '"><canvas data-id="' + id + '" data-n="' + n + '"></canvas></span><span class="srp-thn">' + label + ' <i data-prs="' + id + "/" + n + '"></i></span></a>';
  }

  /* ---- temporary lock (site only): no print, copy or export of the records while design and development go on.
     To reopen everything set PR_LOCK to false and rebuild. Filling, saving, backup and restore of the user's own data stay open. ---- */
  var PR_LOCK = !window.__srDesktop && !window.__srApp;
  var PR_LOCK_MSG = "لا يمكن الطباعة أو النسخ أو التصدير حاليًا حتى ننتهي من التصميم والتطوير.";
  function prLockNote() { return PR_LOCK ? '<p class="srp-lock" role="note">' + UI.doc + " " + PR_LOCK_MSG + "</p>" : ""; }
  function prLocked() { if (!PR_LOCK) return false; toast(PR_LOCK_MSG); return true; }
  if (PR_LOCK) {
    document.documentElement.classList.add("srp-locked");
    var prInRec = function (t) { return t && t.closest && t.closest("#srxPdf"); };
    var prIsField = function (t) { return t && t.closest && t.closest("input,textarea,select,[contenteditable=true]"); };
    ["copy", "cut"].forEach(function (ev) {
      document.addEventListener(ev, function (e) { if (prInRec(e.target) && !prIsField(e.target)) { e.preventDefault(); toast(PR_LOCK_MSG); } }, true);
    });
    document.addEventListener("contextmenu", function (e) { if (prInRec(e.target) && !prIsField(e.target)) e.preventDefault(); }, true);
    document.addEventListener("dragstart", function (e) { if (prInRec(e.target) && /^(CANVAS|IMG)$/.test(e.target.tagName)) e.preventDefault(); }, true);
    document.addEventListener("keydown", function (e) {
      if (!(e.ctrlKey || e.metaKey) || !document.getElementById("srxPdf")) return;
      if (/^p$/i.test(e.key)) { e.preventDefault(); e.stopPropagation(); toast(PR_LOCK_MSG); }
    }, true);
  }

  /* ---- #pdf: domains, favourites, search in what was entered ---- */
  function prIndex(box) {
    document.title = "السجلات والنماذج · السجلات المدرسية";
    var tot = PDF_FILES.reduce(function (a, f) { return a + f[2]; }, 0);
    box.innerHTML = crumbs([["السجلات والنماذج"]]) +
      '<header class="srx-ph">' + schoolIcon("records", "lg", null, icon("folder")) + '<div><h1>السجلات والنماذج</h1><p>' +
      "ملفات السجلات الأصلية كما هي (" + AR(PDF_FILES.length) + " ملفات، " + AR(tot) + " صفحة)، تُعبّأ إلكترونيًا فوق الصفحة الأصلية وتُحفظ على جهازك، ثم تُصدَّر أو تُطبع معبأة أو فارغة للتعبئة اليدوية.</p></div></header>" + prLockNote() +
      '<div class="srp-bar"><span class="srp-note">' + UI.doc + " العام الدراسي للحفظ: <b>" + esc(prYear() === "0" ? "غير محدد" : AR(prYear()) + "هـ") + '</b> · من «بيانات المدرسة»</span>' +
      '<span class="srp-sp"></span><button class="srx-btn" type="button" data-prx="exm">تصدير من عدة مجالات</button><button class="srx-btn" type="button" data-prx="bk">تنزيل نسخة من التعبئة</button><button class="srx-btn" type="button" data-prx="rs">استرجاع نسخة</button></div>' +
      '<div class="srx-tools"><div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srpQ" placeholder="ابحث فيما عبّأته: اسم، رقم، عبارة…" autocomplete="off" aria-label="ابحث فيما عبّأته"></div><span class="srx-count" id="srpQN" role="status"></span></div>' +
      '<div id="srpRes"></div>' +
      '<div class="srp-files">' + PDF_FILES.map(function (f) {
        return '<a class="srp-file" href="#pdf/' + f[0] + '">' + schoolIcon({ kind: "record", id: f[0] }, 84, null, icon(f[3])) + '<span class="tx"><b>' + esc(f[1]) + "</b><small>" + AR(f[2]) + ' صفحة · <span data-prc="' + f[0] + '">…</span></small></span><span class="srp-go">' + (SI.arrow || "") + "</span></a>";
      }).join("") + "</div>" +
      '<section class="srp-favs" id="srpFavs" hidden><h2>المفضلة</h2><div class="srp-thumbs" id="srpFavT"></div></section>';
    Promise.all([prSummary(), prMeta("fav", []), prManifest()]).then(function (a) {
      var S = a[0], c = {}, arch = {};
      Object.keys(S).forEach(function (k) { var id = k.split("/")[0]; if (S[k].data || S[k].st) c[id] = (c[id] || 0) + 1; });
      [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { var n = c[s.getAttribute("data-prc")] || 0; s.textContent = n ? "بدأ العمل في " + cnt(n, PAGES) : "لم تبدأ التعبئة"; });
      var fav = a[1].filter(function (k) { var p = k.split("/"), f = prFile(p[0]); return f && +p[1] >= 1 && +p[1] <= f[2]; });
      if (fav.length) {
        document.getElementById("srpFavs").hidden = false;
        var th = document.getElementById("srpFavT");
        th.innerHTML = fav.map(function (k) { var p = k.split("/"), pg = a[2][p[0]].pages[+p[1] - 1]; return prThumbHTML(p[0], +p[1], pg.o, esc(prFile(p[0])[1]) + " · صفحة " + AR(p[1])); }).join("");
        prThumbs(th); prPaintStatus(th, S);
      }
    }).catch(function () { [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { s.textContent = ""; }); });
    var q = document.getElementById("srpQ"), qt = 0;
    q.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { prSearch(q.value.trim()); }, 200); });
  }
  function prSearch(q) {
    var res = document.getElementById("srpRes"), n = document.getElementById("srpQN"); if (!res) return;
    if (!q) { res.innerHTML = ""; n.textContent = ""; return; }
    var nq = norm(q), y = prYear() + "|";
    prAllOf("vals").then(function (all) {
      var hits = [];
      all.forEach(function (x) {
        if (x.k.indexOf(y) !== 0) return;
        var p = x.k.split("|"), f = prFile(p[2]); if (!f) return;
        for (var i in x.r.v) { var t = x.r.v[i]; if (typeof t !== "string" || /^data:/.test(t)) continue; if (norm(t).indexOf(nq) >= 0) { hits.push({ f: f, n: +p[3], c: p[1], t: t }); break; } }
      });
      n.textContent = hits.length ? cnt(hits.length, PAGES) : "لا نتائج";
      res.innerHTML = hits.length ? '<ul class="srp-hits">' + hits.slice(0, 100).map(function (h) {
        return '<li><a href="#pdf/' + h.f[0] + "/" + h.n + '" data-cp="' + esc(h.c) + '"><b>' + esc(h.f[1]) + " · صفحة " + AR(h.n) + (h.c !== "1" ? " · النسخة " + AR(h.c) : "") + "</b><small>" + esc(h.t.slice(0, 120)) + "</small></a></li>";
      }).join("") + "</ul>" : "";
    });
  }

  /* ---- thumbnails ---- */
  var prThumbQ = [], prThumbBusy = 0, prThumbIO = null;
  function prThumbNext() {
    while (prThumbBusy < 2 && prThumbQ.length) {
      var j = prThumbQ.shift(); if (!j.cv.isConnected) continue;
      prThumbBusy++;
      (function (j) {
        prDoc(j.id).then(function (d) { return d.getPage(j.n); }).then(function (pg) {
          var vp1 = pg.getViewport({ scale: 1 }), s = (j.cv.clientWidth || 160) * Math.min(2, devicePixelRatio || 1) / vp1.width, vp = pg.getViewport({ scale: s });
          j.cv.width = Math.ceil(vp.width); j.cv.height = Math.ceil(vp.height);
          return pg.render({ canvasContext: j.cv.getContext("2d"), viewport: vp }).promise;
        }).catch(function () {}).then(function () { prThumbBusy--; j.cv.classList.add("on"); prThumbNext(); });
      })(j);
    }
  }
  function prThumbs(root) {
    if (!prThumbIO) prThumbIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { prThumbIO.unobserve(e.target); prThumbQ.push({ id: e.target.getAttribute("data-id"), n: +e.target.getAttribute("data-n"), cv: e.target }); prThumbNext(); } });
    }, { rootMargin: "300px" });
    [].forEach.call(root.querySelectorAll("canvas[data-n]"), function (c) { prThumbIO.observe(c); });
  }
  function prPaintStatus(root, S) {
    [].forEach.call(root.querySelectorAll("[data-prs]"), function (i) {
      var s = S[i.getAttribute("data-prs")]; if (!s || (!s.st && s.copies < 2)) { i.className = ""; i.textContent = ""; return; }
      i.className = "srp-st on s-" + (s.st || "none");
      i.textContent = (s.st ? PR_ST[s.st] : "") + (s.copies > 1 ? (s.st ? " · " : "") + cnt(s.copies, COPIES) : "");
    });
  }

  /* ---- #pdf/<file>: pages, filters ---- */
  function prPages(box, f) {
    document.title = f[1] + " · السجلات المدرسية";
    var FL = [["all", "الكل"], ["fav", "المفضلة"], ["fill", "قيد التعبئة"], ["draft", "مسودة"], ["done", "مكتمل"], ["arch", "مؤرشف"], ["none", "لم تبدأ"]];
    box.innerHTML = crumbs([["السجلات والنماذج", "#pdf"], [f[1]]]) +
      '<header class="srx-ph">' + schoolIcon({ kind: "record", id: f[0] }, 96, null, icon(f[3])) + '<div><h1>' + esc(f[1]) + "</h1><p>" + AR(f[2]) + " صفحة من الملف الأصلي. اختر الصفحة لتعبئتها أو تصديرها.</p></div></header>" + prLockNote() +
      '<div class="srp-bar"><div class="srp-chips" role="group" aria-label="تصفية الصفحات">' + FL.map(function (x) { return '<button type="button" class="srp-chip" data-srx-free data-prf="' + x[0] + '" aria-pressed="' + (prSt.filter === x[0]) + '">' + x[1] + "</button>"; }).join("") +
      '</div><span class="srp-sp"></span><span class="srp-note" id="srpLoad">جارٍ تحميل الملف…</span><button class="srx-btn" type="button" data-prx="ex">تصدير أو طباعة من هذا الملف</button></div>' +
      '<div class="srp-thumbs" id="srpThumbs"></div><p class="srp-note" id="srpNone" hidden>لا توجد صفحات بهذه الحالة.</p>';
    Promise.all([prManifest(), prSummary(), prMeta("fav", [])]).then(function (a) {
      var mf = a[0][f[0]], th = document.getElementById("srpThumbs"); if (!th) return;
      th.innerHTML = mf.pages.map(function (p) { return prThumbHTML(f[0], p.n, p.o, "صفحة " + AR(p.n) + (p.o === "L" ? " · أفقية" : "")); }).join("");
      prThumbs(th); prPaintStatus(th, a[1]);
      box._S = a[1]; box._fav = a[2]; prFilter(box, f);
    }).then(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = ""; })
      .catch(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = "تعذّر تحميل الملف. تحقق من الاتصال ثم أعد فتح الصفحة."; });
    prDoc(f[0]).catch(function () {});
  }
  function prFilter(box, f) {
    var S = box._S || {}, fav = box._fav || [], k = prSt.filter, shown = 0;
    [].forEach.call(box.querySelectorAll(".srp-th"), function (a) {
      var n = a.getAttribute("data-pn"), s = S[f[0] + "/" + n] || {}, st = s.st || "none";
      var on = k === "all" || (k === "fav" ? fav.indexOf(f[0] + "/" + n) >= 0 : st === k);
      a.hidden = !on; if (on) shown++;
    });
    [].forEach.call(box.querySelectorAll("[data-prf]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-prf") === k); });
    var none = document.getElementById("srpNone"); if (none) none.hidden = !!shown;
  }

  /* ---- viewer + fill layer + field editor ---- */
  var PV = null;   /* { f, n, p, tpl, fl, c, copies, v, st, fav, undo, redo, timer, dirty, preview, edit, sel, tundo, tredo } */
  function prFs(fl) { return Math.max(5, Math.min(fl[4] === "m" ? 10.5 : 12, fl[3] * (fl[4] === "c" ? 0.8 : 0.68))); }
  function prPos(p, r) { return "left:" + (r[0] / p.w * 100).toFixed(3) + "%;top:" + (r[1] / p.h * 100).toFixed(3) + "%;width:" + (r[2] / p.w * 100).toFixed(3) + "%;height:" + (r[3] / p.h * 100).toFixed(3) + "%"; }
  var SVGI = null;   /* built on first use: SVG() is defined later in the shell */
  function prIcons() { return SVGI || (SVGI = {
    undo: SVG('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    redo: SVG('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    star: SVG('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    edit: SVG('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>')
  }); }
  function prViewer(box, f, n) {
    document.title = f[1] + " · صفحة " + AR(n) + " · السجلات المدرسية";
    box.classList.add("srp-v");
    var SVGI = prIcons();
    box.innerHTML = crumbs([["السجلات والنماذج", "#pdf"], [f[1], "#pdf/" + f[0]], ["صفحة " + AR(n)]]) +
      '<div class="srp-tb" role="toolbar" aria-label="أدوات الصفحة">' +
        '<a class="srx-btn ic" href="#pdf/' + f[0] + "/" + (n - 1) + '"' + (n > 1 ? "" : ' aria-disabled="true" tabindex="-1"') + ' aria-label="الصفحة السابقة">›</a>' +
        '<label class="srp-pn">صفحة <input type="number" min="1" max="' + f[2] + '" value="' + n + '" id="srpN" aria-label="رقم الصفحة"> من ' + AR(f[2]) + "</label>" +
        '<a class="srx-btn ic" href="#pdf/' + f[0] + "/" + (n + 1) + '"' + (n < f[2] ? "" : ' aria-disabled="true" tabindex="-1"') + ' aria-label="الصفحة التالية">‹</a>' +
        '<span class="srp-sep"></span>' +
        '<button class="srx-btn ic" type="button" data-prx="zo" data-srx-free aria-label="تصغير">−</button><button class="srx-btn" type="button" data-prx="fit" data-srx-free id="srpZ">ملاءمة العرض</button><button class="srx-btn ic" type="button" data-prx="zi" data-srx-free aria-label="تكبير">+</button>' +
        '<span class="srp-sep"></span>' +
        '<button class="srx-btn" type="button" data-prx="mode" data-srx-free id="srpMode" aria-pressed="false">معاينة</button>' +
        '<button class="srx-btn" type="button" data-prx="show" data-srx-free id="srpShow" aria-pressed="true">إخفاء الحقول</button>' +
        '<button class="srx-btn ic" type="button" data-prx="un" aria-label="تراجع" title="تراجع">' + SVGI.undo + '</button><button class="srx-btn ic" type="button" data-prx="re" aria-label="إعادة" title="إعادة">' + SVGI.redo + "</button>" +
        '<button class="srx-btn ic srp-fav" type="button" data-prx="fav" id="srpFav" aria-pressed="false" aria-label="إضافة إلى المفضلة" title="المفضلة">' + SVGI.star + "</button>" +
        '<span class="srp-sp"></span><span class="srp-save" id="srpSave" role="status">—</span>' +
        '<button class="srx-btn" type="button" data-prx="sv">حفظ</button><button class="srx-btn pri" type="button" data-prx="ex">تصدير وطباعة</button>' +
        '<div class="srp-tb2">' +
          '<label class="srp-sel">النسخة <select id="srpCopy" aria-label="نسخة النموذج"></select></label>' +
          '<button class="srx-btn" type="button" data-prx="cnew">＋ نسخة جديدة</button>' +
          '<button class="srx-btn" type="button" data-prx="cdel" id="srpCDel" hidden>حذف هذه النسخة</button>' +
          '<label class="srp-sel">الحالة <select id="srpStSel" aria-label="حالة الصفحة"><option value="">تلقائية</option><option value="draft">مسودة</option><option value="done">مكتمل</option><option value="arch">مؤرشف</option></select></label>' +
          '<span class="srp-stv" id="srpStV"></span><span class="srp-sp"></span>' +
          '<button class="srx-btn" type="button" data-prx="edit" id="srpEditB" aria-pressed="false">' + SVGI.edit + " تحرير الحقول</button>" +
        "</div>" +
      "</div>" +
      '<div class="srp-ed" id="srpEd" hidden role="toolbar" aria-label="أدوات تحرير الحقول">' +
        '<span class="srp-edh">تحرير الحقول: اسحب على مكان فارغ لإضافة حقل، واسحب الحقل لتحريكه، وزاويته لتغيير حجمه.</span>' +
        '<label class="srp-sel">النوع <select id="srpEType" disabled aria-label="نوع الحقل">' + PR_TYPES.map(function (t) { return '<option value="' + t[0] + '">' + t[1] + "</option>"; }).join("") + "</select></label>" +
        '<button class="srx-btn" type="button" data-pre="dup" disabled>تكرار الحقل</button><button class="srx-btn" type="button" data-pre="del" disabled>حذف الحقل</button>' +
        '<button class="srx-btn ic" type="button" data-pre="un" aria-label="تراجع عن آخر تعديل للحقول">' + SVGI.undo + '</button><button class="srx-btn ic" type="button" data-pre="re" aria-label="إعادة تعديل الحقول">' + SVGI.redo + "</button>" +
        '<span class="srp-sp"></span><button class="srx-btn" type="button" data-pre="reset">استعادة الحقول الآلية</button><button class="srx-btn pri" type="button" data-pre="done">إنهاء التحرير</button>' +
      "</div>" +
      '<div class="srp-stage" id="srpStage"><div class="srp-pg" id="srpPg"><canvas id="srpCv"></canvas><div class="srp-hd" id="srpHd"></div><div class="srp-ov" id="srpOv"></div></div><p class="srp-note" id="srpMsg">جارٍ تحميل الصفحة…</p></div>';
    var me = PV = { f: f, n: n, p: null, tpl: null, fl: [], c: prSt.copyOf[f[0] + "/" + n] || "1", copies: [], v: {}, st: "", undo: [], redo: [], timer: 0, dirty: false, preview: false, edit: false, sel: null, tundo: [], tredo: [] };
    document.getElementById("srpN").addEventListener("change", function () { var k = Math.max(1, Math.min(f[2], +prDigits(this.value) || 1)); location.hash = "#pdf/" + f[0] + "/" + k; });
    document.getElementById("srpCopy").addEventListener("change", function () { prSwitchCopy(me, this.value); });
    document.getElementById("srpStSel").addEventListener("change", function () { prSetStatus(me, this.value); });
    document.getElementById("srpEType").addEventListener("change", function () { prEditType(me, this.value); });
    Promise.all([prManifest(), prTpl(f[0], n), prCopies(f[0], n), prMeta("fav", [])]).then(function (a) {
      if (PV !== me) return;
      me.p = a[0][f[0]].pages[n - 1]; me.tpl = a[1]; me.fl = prFields(me.p, me.tpl); me.copies = a[2];
      if (!me.copies.some(function (x) { return x.c === me.c; })) me.c = "1";
      prPaintFav(me, a[3].indexOf(f[0] + "/" + n) >= 0);
      return prLoadCopy(me).then(function () { return prRender(me); });
    }).catch(function () { var m = document.getElementById("srpMsg"); if (m) m.textContent = "تعذّر تحميل الصفحة. تحقق من الاتصال ثم أعد فتحها."; });
  }
  function prLoadCopy(me) {
    return Promise.all([prLoad(me.f[0], me.n, me.c), prMeta("st|" + prYear() + "|" + me.c + "|" + me.f[0] + "|" + me.n, "")]).then(function (a) {
      if (PV !== me) return;
      me.v = a[0]; me.st = a[1] || ""; me.undo = []; me.redo = [];
      var sel = document.getElementById("srpCopy");
      sel.innerHTML = me.copies.map(function (x) { return '<option value="' + esc(x.c) + '"' + (x.c === me.c ? " selected" : "") + ">" + esc(prCopyName(x)) + "</option>"; }).join("");
      document.getElementById("srpCDel").hidden = me.c === "1";
      document.getElementById("srpStSel").value = me.st;
      prBuildFields(me); prSaved(me, "saved"); prPaintSt(me);
    });
  }
  function prSwitchCopy(me, c) {
    prFlush(me).then(function () { me.c = c; prSt.copyOf[me.f[0] + "/" + me.n] = c; return prLoadCopy(me); });
  }
  function prNewCopy(me) {
    prFlush(me).then(function () {
      var max = me.copies.reduce(function (a, x) { return Math.max(a, +x.c || 0); }, 0), c = String(max + 1);
      me.copies = me.copies.concat([{ c: c, name: "" }]);
      return prSetMeta("copies|" + prYear() + "|" + me.f[0] + "|" + me.n, me.copies).then(function () {
        me.c = c; prSt.copyOf[me.f[0] + "/" + me.n] = c; toast("✓ أُنشئت " + prCopyName({ c: c }) + " من هذا النموذج"); return prLoadCopy(me);
      });
    });
  }
  function prDelCopy(me) {
    if (me.c === "1") return;
    var name = prCopyName(me.copies.filter(function (x) { return x.c === me.c; })[0] || { c: me.c });
    var m = modal('<h2 class="srx-mt">حذف ' + esc(name) + "</h2><p>ستُحذف بيانات " + esc(name) + " من هذه الصفحة نهائيًا من هذا الجهاز، ولا يمكن التراجع عن ذلك. تبقى النسخ الأخرى كما هي.</p>" +
      '<div class="srx-mb"><button class="srx-btn danger" type="button" data-go>حذف النسخة نهائيًا</button><button class="srx-btn" type="button" data-close>إلغاء</button></div>');
    m.el.querySelector("[data-go]").onclick = function () {
      clearTimeout(me.timer); me.dirty = false;
      var y = prYear(), c = me.c;
      me.copies = me.copies.filter(function (x) { return x.c !== c; });
      Promise.all([prPut("vals", prKey(me.f[0], me.n, c), null), prSetMeta("st|" + y + "|" + c + "|" + me.f[0] + "|" + me.n, null),
        prSetMeta("copies|" + y + "|" + me.f[0] + "|" + me.n, me.copies.length > 1 ? me.copies : null)]).then(function () {
        m.close(); me.c = "1"; prSt.copyOf[me.f[0] + "/" + me.n] = "1"; toast("حُذفت " + name); prLoadCopy(me);
      });
    };
  }
  function prSetStatus(me, st) {
    me.st = st; prPaintSt(me);
    prSetMeta("st|" + prYear() + "|" + me.c + "|" + me.f[0] + "|" + me.n, st || null).then(function () { toast(st ? "✓ الحالة: " + PR_ST[st] : "الحالة تُحسب تلقائيًا"); });
  }
  function prPaintSt(me) {
    var el = document.getElementById("srpStV"); if (!el) return;
    var s = me.st || (prFilled(me.v) ? "fill" : "");
    el.className = "srp-stv srp-st on s-" + (s || "none"); el.textContent = PR_ST[s];
  }
  function prPaintFav(me, on) {
    me.fav = on; var b = document.getElementById("srpFav"); if (!b) return;
    b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "إزالة من المفضلة" : "إضافة إلى المفضلة"); b.classList.toggle("on", on);
  }
  function prToggleFav(me) {
    var k = me.f[0] + "/" + me.n;
    prMeta("fav", []).then(function (fav) {
      var on = fav.indexOf(k) < 0; fav = fav.filter(function (x) { return x !== k; }); if (on) fav.unshift(k);
      return prSetMeta("fav", fav).then(function () { prPaintFav(me, on); toast(on ? "✓ أُضيفت الصفحة إلى المفضلة" : "أُزيلت الصفحة من المفضلة"); });
    });
  }

  function prFieldHTML(me, x) {
    var r = x.r, t = r[4], v = me.v[x.k], st = 'style="' + prPos(me.p, r) + ";--fs:" + prFs(r).toFixed(1) + '"', a = 'data-i="' + esc(x.k) + '" ' + st;
    if (t === "c") return '<button type="button" class="srp-f c' + (v ? " on" : "") + '" ' + a + ' role="checkbox" aria-checked="' + !!v + '" aria-label="مربع اختيار">' + (v ? "✓" : "") + "</button>";
    if (t === "sig" || t === "img") {
      var label = t === "sig" ? "توقيع" : "ختم أو صورة";
      var content = prImageValue(v) ? '<img alt="" src="' + esc(v) + '">' : "<span>" + esc(v || label) + "</span>";
      return '<button type="button" class="srp-f img' + (v ? " on" : "") + '" ' + a + ' aria-label="' + label + '">' + content + "</button>";
    }
    if (t === "m") return '<textarea class="srp-f m" ' + a + ' dir="auto" aria-label="حقل نصي">' + esc(v || "") + "</textarea>";
    return '<input class="srp-f ' + t + '" ' + a + ' dir="auto" value="' + esc(v || "") + '" aria-label="' + ({ num: "رقم الخطاب", att: "المرفقات", date: "التاريخ", dt: "التاريخ" }[t] || "حقل نصي") + '"' + (t === "date" || t === "dt" ? ' placeholder=" "' : "") + ">";
  }
  function prBuildFields(me) {
    var p = me.p, ov = document.getElementById("srpOv"), hd = document.getElementById("srpHd"); if (!ov) return;
    if (me.edit) return prBuildEdit(me);
    ov.innerHTML = me.fl.map(function (x) { return prFieldHTML(me, x); }).join("");
    var h = prHead(true);
    hd.innerHTML = ["school", "region"].map(function (k) {
      var b = p.head[k]; if (!b) return "";
      return '<span class="srp-lh" style="left:' + ((b[0] - 18) / p.w * 100).toFixed(3) + "%;top:" + ((b[1] - 2) / p.h * 100).toFixed(3) + "%;width:" + ((b[2] + 20) / p.w * 100).toFixed(3) + "%;height:" + ((b[3] + 6) / p.h * 100).toFixed(3) + '%;--fs:' + (b[3] * 0.62).toFixed(1) + '">' + esc(h[k]) + "</span>";
    }).join("");
    ov.oninput = function (e) {
      var t = e.target, i = t.getAttribute("data-i"); if (i == null || me.edit) return;
      var old = me.v[i] == null ? "" : me.v[i];
      if (!t._u) { me.undo.push([i, old]); me.redo = []; t._u = 1; }
      me.v[i] = t.value; prDirty(me);
    };
    ov.onfocusout = function (e) { if (e.target._u) e.target._u = 0; };
    ov.onclick = function (e) {
      if (me.preview || me.edit) return;
      var t = e.target.closest(".srp-f.c");
      if (t) { var i = t.getAttribute("data-i"), now = !me.v[i]; me.undo.push([i, !!me.v[i]]); me.redo = []; me.v[i] = now; prPaintField(me, i); prDirty(me); return; }
      var g = e.target.closest(".srp-f.img"); if (g) prImgModal(me, g.getAttribute("data-i"));
    };
    prMode(me);
  }
  function prPaintField(me, i) {
    var t = document.querySelector('#srpOv [data-i="' + i + '"]'); if (!t) return;
    var v = me.v[i];
    if (t.classList.contains("c")) { t.classList.toggle("on", !!v); t.setAttribute("aria-checked", !!v); t.textContent = v ? "✓" : ""; }
    else if (t.classList.contains("img")) { var x = me.fl.filter(function (q) { return q.k === i; })[0]; if (x) t.outerHTML = prFieldHTML(me, x); }
    else t.value = v || "";
  }
  function prSetVal(me, i, val) { var old = me.v[i] == null ? "" : me.v[i]; me.undo.push([i, old]); me.redo = []; me.v[i] = val; prPaintField(me, i); prDirty(me); }
  function prDirty(me) {
    me.dirty = true; prSaved(me, "wait"); prPaintSt(me);
    clearTimeout(me.timer); me.timer = setTimeout(function () { prFlush(me); }, 700);
  }
  function prFlush(me) {
    clearTimeout(me.timer); if (!me || !me.dirty) return Promise.resolve();
    me.dirty = false; prSaved(me, "busy");
    var snap = JSON.parse(JSON.stringify(me.v));
    return prSave(me.f[0], me.n, me.c, snap).then(function () { if (!me.dirty) prSaved(me, "saved"); }, function () { me.dirty = true; prSaved(me, "err"); });
  }
  function prSaved(me, s) {
    var el = document.getElementById("srpSave"); if (!el || PV !== me) return;
    el.className = "srp-save " + s;
    el.textContent = { wait: "تعديلات لم تُحفظ بعد", busy: "جارٍ الحفظ…", saved: prFilled(me.v) ? "✓ محفوظ على هذا الجهاز" : "لم تبدأ التعبئة", err: "تعذّر الحفظ — أعد المحاولة" }[s];
  }
  function prUndo(me, back) {
    var a = back ? me.undo : me.redo, b = back ? me.redo : me.undo, x = a.pop(); if (!x) { toast(back ? "لا يوجد ما يُتراجع عنه" : "لا يوجد ما يُعاد"); return; }
    var i = x[0], cur = me.v[i] == null ? "" : me.v[i]; b.push([i, cur]); me.v[i] = x[1]; prPaintField(me, i); prDirty(me);
  }
  function prMode(me) {
    var box = document.getElementById("srxPdf"); if (!box) return;
    box.classList.toggle("srp-prev", !!me.preview); box.classList.toggle("srp-hide", !prSt.show && !me.edit); box.classList.toggle("srp-edit", !!me.edit);
    [].forEach.call(document.querySelectorAll("#srpOv input, #srpOv textarea"), function (t) { t.readOnly = !!me.preview; });
    var m = document.getElementById("srpMode"), s = document.getElementById("srpShow");
    if (m) { m.textContent = me.preview ? "تعبئة" : "معاينة"; m.setAttribute("aria-pressed", !!me.preview); }
    if (s) { s.textContent = prSt.show ? "إخفاء الحقول" : "إظهار الحقول"; s.setAttribute("aria-pressed", prSt.show); }
  }
  var prRT = null;
  function prRender(me) {
    var st = document.getElementById("srpStage"), pg = document.getElementById("srpPg"), cv = document.getElementById("srpCv"); if (!st || !me.p) return;
    var p = me.p, avail = Math.max(280, st.clientWidth - 2), fit = Math.min(avail, p.o === "L" ? 1100 : 860), w = Math.round(prSt.zoom ? fit * prSt.zoom : fit), h = Math.round(w * p.h / p.w);
    pg.style.width = w + "px"; pg.style.height = h + "px"; pg.style.setProperty("--k", (w / p.w).toFixed(4));
    var z = document.getElementById("srpZ"); if (z) z.textContent = prSt.zoom ? "ملاءمة العرض · " + AR(Math.round(prSt.zoom * 100)) + "٪" : "ملاءمة العرض";
    return prDoc(me.f[0]).then(function (d) { return d.getPage(me.n); }).then(function (page) {
      if (PV !== me) return;
      var dpr = Math.min(3, devicePixelRatio || 1), vp = page.getViewport({ scale: w * dpr / p.w });
      if (prRT) try { prRT.cancel(); } catch (e) {}
      var off = document.createElement("canvas"); off.width = Math.ceil(vp.width); off.height = Math.ceil(vp.height);
      prRT = page.render({ canvasContext: off.getContext("2d"), viewport: vp });
      return prRT.promise.then(function () {
        if (PV !== me) return;
        cv.width = off.width; cv.height = off.height; cv.getContext("2d").drawImage(off, 0, 0);
        var m = document.getElementById("srpMsg"); if (m) m.textContent = "";
        pg.classList.add("on");
        prDoc(me.f[0]).then(function (d) { if (me.n > 1) d.getPage(me.n - 1); if (me.n < me.f[2]) d.getPage(me.n + 1); });
      }, function () {});
    });
  }
  var prRz = 0;
  addEventListener("resize", function () { clearTimeout(prRz); prRz = setTimeout(function () { if (PV && document.getElementById("srpPg")) prRender(PV); }, 200); });
  addEventListener("hashchange", function () { if (PV) prFlush(PV); if (PV && !document.getElementById("srpOv")) PV = null; });
  addEventListener("pagehide", function () { if (PV) prFlush(PV); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && PV) prFlush(PV); });

  /* ---- field editor ---- */
  function prEditToggle(me, on) {
    if (on) { prFlush(me); me.preview = false; }
    me.edit = on; me.sel = null;
    document.getElementById("srpEd").hidden = !on;
    var b = document.getElementById("srpEditB"); b.setAttribute("aria-pressed", on); b.classList.toggle("pri", on);
    prBuildFields(me); prMode(me); prEditPanel(me);
  }
  function prBuildEdit(me) {
    var p = me.p, ov = document.getElementById("srpOv"), name = {}; PR_TYPES.forEach(function (t) { name[t[0]] = t[1]; });
    ov.innerHTML = me.fl.map(function (x) {
      return '<div class="srp-e t-' + x.r[4] + (me.sel === x.k ? " sel" : "") + '" data-k="' + esc(x.k) + '" style="' + prPos(p, x.r) + '" title="' + esc(name[x.r[4]] || "حقل") + '"><span class="h" aria-hidden="true"></span></div>';
    }).join("");
    ov.oninput = ov.onclick = ov.onfocusout = null;
    prMode(me);
  }
  function prEditPanel(me) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0], ty = document.getElementById("srpEType");
    ty.disabled = !x; if (x) ty.value = PR_TYPES.some(function (t) { return t[0] === x.r[4]; }) ? x.r[4] : "t";
    [].forEach.call(document.querySelectorAll('#srpEd [data-pre="dup"], #srpEd [data-pre="del"]'), function (b) { b.disabled = !x; });
  }
  function prTplSnap(me) { return JSON.stringify(me.tpl || {}); }
  function prTplOp(me, fn) {
    me.tundo.push(prTplSnap(me)); me.tredo = [];
    var t = me.tpl ? JSON.parse(JSON.stringify(me.tpl)) : { add: {}, mod: {}, del: [], seq: 0 };
    t.add = t.add || {}; t.mod = t.mod || {}; t.del = t.del || []; t.seq = t.seq || 0;
    fn(t); prTplCommit(me, t);
  }
  function prTplCommit(me, t) {
    var empty = !t || (!Object.keys(t.add || {}).length && !Object.keys(t.mod || {}).length && !(t.del || []).length);
    me.tpl = empty ? null : t; if (me.tpl) me.tpl.t = Date.now();
    me.fl = prFields(me.p, me.tpl);
    if (me.sel && !me.fl.some(function (q) { return q.k === me.sel; })) me.sel = null;
    prBuildEdit(me); prEditPanel(me);
    prPut("tpl", me.f[0] + "|" + me.n, me.tpl).catch(function () { toast("تعذّر حفظ تعديل الحقول"); });
  }
  function prSetRect(t, k, r) { if (/^a/.test(k)) t.add[k] = r; else t.mod[k] = r; }
  function prEditType(me, type) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0]; if (!x) return;
    prTplOp(me, function (t) { var r = x.r.slice(); r[4] = type; prSetRect(t, x.k, r); });
  }
  function prEditDel(me) {
    var k = me.sel; if (!k) return;
    prTplOp(me, function (t) { if (/^a/.test(k)) delete t.add[k]; else { delete t.mod[k]; if (t.del.indexOf(k) < 0) t.del.push(k); } });
    toast("حُذف الحقل من الصفحة. ما كُتب فيه سابقًا يبقى محفوظًا ويعود إن استعدت الحقول الآلية");
  }
  function prEditDup(me) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0]; if (!x) return;
    var k; prTplOp(me, function (t) { t.seq++; k = "a" + t.seq; var r = x.r.slice(); r[1] = Math.min(me.p.h - r[3], r[1] + r[3] + 2); t.add[k] = r; });
    me.sel = k; prBuildEdit(me); prEditPanel(me);
  }
  function prEditUndo(me, back) {
    var a = back ? me.tundo : me.tredo, b = back ? me.tredo : me.tundo; if (!a.length) { toast(back ? "لا يوجد ما يُتراجع عنه" : "لا يوجد ما يُعاد"); return; }
    b.push(prTplSnap(me)); var t = JSON.parse(a.pop()); prTplCommit(me, Object.keys(t).length ? t : null);
  }
  function prEditReset(me) {
    if (!me.tpl) { toast("الحقول في هذه الصفحة هي الحقول الآلية"); return; }
    me.tundo.push(prTplSnap(me)); me.tredo = []; prTplCommit(me, null); toast("استُعيدت الحقول الآلية لهذه الصفحة. يمكنك التراجع");
  }
  /* pointer: drag a field to move it, its corner to resize, empty space to draw a new field */
  var prDrag = null;
  document.addEventListener("pointerdown", function (e) {
    var me = PV; if (!me || !me.edit || e.button > 0) return;
    var ov = e.target.closest && e.target.closest("#srpOv"); if (!ov) return;
    var pg = document.getElementById("srpPg"), R = pg.getBoundingClientRect(), k = R.width / me.p.w;
    var pt = function (ev) { return [(ev.clientX - R.left) / k, (ev.clientY - R.top) / k]; }, b = e.target.closest(".srp-e"), s = pt(e);
    if (b) {
      me.sel = b.getAttribute("data-k");
      [].forEach.call(ov.querySelectorAll(".srp-e.sel"), function (q) { q.classList.remove("sel"); }); b.classList.add("sel"); prEditPanel(me);
      var x = me.fl.filter(function (q) { return q.k === me.sel; })[0];
      prDrag = { me: me, el: b, k: me.sel, r0: x.r.slice(), s: s, rs: e.target.classList.contains("h"), pt: pt, moved: false };
    } else {
      var el = document.createElement("div"); el.className = "srp-e new"; ov.appendChild(el);
      prDrag = { me: me, el: el, k: null, r0: [s[0], s[1], 0, 0, "t"], s: s, nw: true, pt: pt, moved: false };
      me.sel = null; [].forEach.call(ov.querySelectorAll(".srp-e.sel"), function (q) { q.classList.remove("sel"); }); prEditPanel(me);
    }
    try { ov.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  });
  function prDragRect(d, ev) {
    var q = d.pt(ev), dx = q[0] - d.s[0], dy = q[1] - d.s[1], r = d.r0.slice(), P = d.me.p, R5 = function (v) { return Math.round(v * 2) / 2; };
    if (d.nw) r = [Math.min(d.s[0], q[0]), Math.min(d.s[1], q[1]), Math.abs(dx), Math.abs(dy), "t"];
    else if (d.rs) { r[0] = Math.min(r[0] + r[2] - 6, r[0] + dx); r[2] = d.r0[2] - (r[0] - d.r0[0]); r[3] = Math.max(6, r[3] + dy); }
    else { r[0] += dx; r[1] += dy; }
    r[0] = R5(Math.max(0, Math.min(P.w - r[2], r[0]))); r[1] = R5(Math.max(0, Math.min(P.h - r[3], r[1]))); r[2] = R5(Math.min(r[2], P.w)); r[3] = R5(Math.min(r[3], P.h));
    d.moved = d.moved || Math.abs(dx) > 1 || Math.abs(dy) > 1;
    return r;
  }
  document.addEventListener("pointermove", function (e) {
    var d = prDrag; if (!d) return;
    var r = prDragRect(d, e); d.el.setAttribute("style", prPos(d.me.p, r));
  });
  document.addEventListener("pointerup", function (e) {
    var d = prDrag; if (!d) return; prDrag = null;
    var me = d.me, r = prDragRect(d, e);
    if (d.nw) {
      d.el.remove();
      if (r[2] < 6 || r[3] < 6) return;
      r[4] = r[3] >= 30 ? "m" : "t";
      var k; prTplOp(me, function (t) { t.seq++; k = "a" + t.seq; t.add[k] = r; });
      me.sel = k; prBuildEdit(me); prEditPanel(me); return;
    }
    if (!d.moved) return;
    prTplOp(me, function (t) { prSetRect(t, d.k, r); });
  });
  document.addEventListener("keydown", function (e) {
    var me = PV; if (!me || !me.edit || !me.sel || /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); prEditDel(me); return; }
    var mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!mv) return;
    e.preventDefault();
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0], s = e.shiftKey ? 5 : 0.5;
    prTplOp(me, function (t) { var r = x.r.slice(); r[0] = Math.max(0, r[0] + mv[0] * s); r[1] = Math.max(0, r[1] + mv[1] * s); prSetRect(t, x.k, r); });
  });

  /* ---- signatures, stamps and pictures ---- */
  function prShrink(src, max, type) {
    return new Promise(function (ok, no) {
      var im = new Image(); im.onload = function () {
        var s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL(type || "image/png"));
      }; im.onerror = no; im.src = src;
    });
  }
  function prTrim(c) {   /* crop a drawn signature to its ink */
    var g = c.getContext("2d"), d = g.getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (var y = 0; y < c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    var p = 8, o = document.createElement("canvas"); x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(c.width - 1, x1 + p); y1 = Math.min(c.height - 1, y1 + p);
    o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext("2d").drawImage(c, -x0, -y0); return o.toDataURL("image/png");
  }
  function prImgModal(me, k) {
    var x = me.fl.filter(function (q) { return q.k === k; })[0]; if (!x) return;
    var isSig = x.r[4] === "sig", cur = me.v[k];
    var m = modal('<h2 class="srx-mt">' + (isSig ? "التوقيع" : "الختم أو الصورة") + '</h2>' +
      '<div class="srp-tabs" role="tablist"><button type="button" role="tab" data-tab="draw" aria-selected="' + isSig + '">رسم بالقلم أو الإصبع</button><button type="button" role="tab" data-tab="up" aria-selected="' + !isSig + '">صورة من الجهاز</button><button type="button" role="tab" data-tab="lib" aria-selected="false">المحفوظة</button></div>' +
      '<div data-pane="draw"' + (isSig ? "" : " hidden") + '><canvas class="srp-pad" width="720" height="260" aria-label="مساحة التوقيع"></canvas><button class="srx-btn" type="button" data-clear>مسح</button></div>' +
      '<div data-pane="up"' + (isSig ? " hidden" : "") + '><label class="srx-btn">اختيار صورة<input type="file" accept="image/png,image/jpeg,image/webp" hidden data-file></label><p class="srp-hint">يُفضّل ختم بخلفية شفافة (PNG). تُصغَّر الصورة وتبقى على جهازك.</p><img class="srp-previmg" alt="" hidden></div>' +
      '<div data-pane="lib" hidden><div class="srp-lib"></div></div>' +
      '<label class="srp-chk"><input type="checkbox" data-keep> حفظها في «المحفوظة» لاستخدامها في صفحات أخرى</label>' +
      '<p class="srp-hint" data-msg role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-use>وضعها في الحقل</button>' + (cur ? '<button class="srx-btn" type="button" data-rm>إزالتها من الحقل</button>' : "") + '<button class="srx-btn" type="button" data-close>إلغاء</button></div>');
    var el = m.el, pad = el.querySelector(".srp-pad"), g = pad.getContext("2d"), drawn = false, up = null, pick = null, tab = isSig ? "draw" : "up", msg = el.querySelector("[data-msg]");
    g.lineWidth = 3.2; g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#0b2a6b";
    var last = null, xy = function (e) { var R = pad.getBoundingClientRect(); return [(e.clientX - R.left) * pad.width / R.width, (e.clientY - R.top) * pad.height / R.height]; };
    pad.addEventListener("pointerdown", function (e) { last = xy(e); try { pad.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
    pad.addEventListener("pointermove", function (e) { if (!last) return; var p = xy(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; drawn = true; });
    pad.addEventListener("pointerup", function () { last = null; });
    el.querySelector("[data-clear]").onclick = function () { g.clearRect(0, 0, pad.width, pad.height); drawn = false; };
    el.querySelector("[data-file]").onchange = function () {
      var fl = this.files && this.files[0]; if (!fl) return;
      if (fl.size > 8e6) { msg.textContent = "الصورة كبيرة جدًا (أكثر من ٨ ميغابايت)."; return; }
      var rd = new FileReader(); rd.onload = function () {
        prShrink(rd.result, 900, /png|webp/.test(fl.type) ? "image/png" : "image/jpeg").then(function (s) { up = s; var i = el.querySelector(".srp-previmg"); i.src = s; i.hidden = false; msg.textContent = ""; })
          .catch(function () { msg.textContent = "تعذّر قراءة الصورة."; });
      }; rd.readAsDataURL(fl);
    };
    prMeta("lib", []).then(function (lib) {
      var box = el.querySelector(".srp-lib");
      box.innerHTML = lib.length ? lib.map(function (it) { return '<button type="button" class="srp-libi" data-lib="' + esc(it.id) + '"><img alt="" src="' + esc(it.src) + '"><small>' + esc(it.kind === "sig" ? "توقيع" : "ختم / صورة") + '</small></button>'; }).join("") : '<p class="srp-hint">لا توجد تواقيع أو أختام محفوظة بعد.</p>';
      box.onclick = function (e) {
        var b = e.target.closest("[data-lib]"); if (!b) return;
        var it = lib.filter(function (q) { return q.id === b.getAttribute("data-lib"); })[0]; pick = it && it.src;
        [].forEach.call(box.querySelectorAll("[data-lib]"), function (q) { q.classList.toggle("on", q === b); });
      };
    });
    el.querySelector(".srp-tabs").onclick = function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.getAttribute("data-tab");
      [].forEach.call(el.querySelectorAll("[data-tab]"), function (q) { q.setAttribute("aria-selected", q === b); });
      [].forEach.call(el.querySelectorAll("[data-pane]"), function (q) { q.hidden = q.getAttribute("data-pane") !== tab; });
      el.querySelector(".srp-chk").hidden = tab === "lib";
    };
    el.querySelector("[data-use]").onclick = function () {
      var src = tab === "draw" ? (drawn ? prTrim(pad) : null) : tab === "up" ? up : pick;
      if (!src) { msg.textContent = tab === "draw" ? "ارسم التوقيع أولًا." : tab === "up" ? "اختر صورة أولًا." : "اختر من المحفوظة أولًا."; return; }
      var done = function () { prSetVal(me, k, src); m.close(); };
      if (tab !== "lib" && el.querySelector("[data-keep]").checked) {
        prMeta("lib", []).then(function (lib) { lib.unshift({ id: "l" + Date.now(), kind: tab === "draw" ? "sig" : "img", name: "", src: src }); return prSetMeta("lib", lib.slice(0, 40)); }).then(done, done);
      } else done();
    };
    var rm = el.querySelector("[data-rm]"); if (rm) rm.onclick = function () { prSetVal(me, k, ""); m.close(); };
  }

  /* ---- electronic signature of the school principal (the app's HTML documents: decisions, letters, minutes…) ----
     Saved on this device only (localStorage «sr-x-esig»). Every «التوقيع: ……» that belongs to the principal — the line
     after «مدير المدرسة», a line holding the principal's name, or a signers' table column headed «مدير المدرسة» — shows it.
     window.__srSig(root) is called by the app (patched in tools/build-extras.py) before a document is shown, printed or saved. */
  var ESIG_KEY = "sr-x-esig", ESIG_MGR = /^\s*(مدير|مديرة)\s+المدرسة\s*[:：]?\s*$/;
  function esigRaw() { try { return JSON.parse(localStorage.getItem(ESIG_KEY) || "null") || null; } catch (e) { return null; } }
  function esigGet() { var v = esigRaw(); return v && v.src && v.on !== false ? v : null; }
  function esigPrincipal() { try { var f = window.__SR && window.__SR.get("jA"); return String((typeof f === "function" && f()) || "").trim(); } catch (e) { return ""; } }
  function esigIsMgr(sp, nm) {
    var td = sp.closest("td"), blk = td || sp.closest("p,li,div"); if (!blk) return false;
    if (td) {
      var tr = td.parentElement, tb = td.closest("table"), i = [].indexOf.call(tr.cells, td);
      for (var r = 0; tb && r < tb.rows.length && tb.rows[r] !== tr; r++) { var c = tb.rows[r].cells[i]; if (c && ESIG_MGR.test(c.textContent)) return true; }
    }
    var txt = blk.textContent.replace(/\s+/g, " ");
    if (nm && txt.indexOf(nm) >= 0) return true;
    if (td) return false;
    for (var k = 0, prev = blk.previousElementSibling; prev && k < 2; k++, prev = prev.previousElementSibling) {
      if (ESIG_MGR.test(prev.textContent)) return true;
      if (k === 0 && blk.classList.contains("sgl") && nm && prev.textContent.indexOf(nm) >= 0) return true;
    }
    return false;
  }
  /* «الاسم: … التوقيع: ……» on one line → two centred lines (name, then signature), so the block lines up under its title */
  function esigTidy(root) {
    [].forEach.call(root.querySelectorAll("p > .fill.sig"), function (sp) {
      var p = sp.parentNode, t = sp.previousSibling;
      if (p.getAttribute("data-sgx") || !t || t.nodeType !== 3) return;
      var i = t.nodeValue.lastIndexOf("التوقيع"); if (i < 0) return;
      var before = "", n = p.firstChild; while (n && n !== t) { before += n.textContent; n = n.nextSibling; }
      before += t.nodeValue.slice(0, i);
      if (!/الاسم\s*[:：]/.test(before) || !before.trim()) return;
      var d = p.ownerDocument, p2 = p.cloneNode(false);
      p2.appendChild(d.createTextNode(t.nodeValue.slice(i)));
      while (sp.nextSibling) p2.appendChild(sp.nextSibling);
      p2.insertBefore(sp, p2.childNodes[1] || null);
      t.nodeValue = t.nodeValue.slice(0, i).replace(/\s+$/, "");
      p.setAttribute("data-sgx", "1"); p2.setAttribute("data-sgx", "1"); p2.classList.add("sgl");
      p.parentNode.insertBefore(p2, p.nextSibling);
    });
  }
  /* live previews that show the raw template text: «التوقيع: ……» → the same signature line the printed copy uses */
  function esigDots(root) {
    var host = root.closest ? root.closest(".lprev") : null, list = host ? [host] : [].slice.call(root.querySelectorAll(".lprev"));
    list.forEach(function (h) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), hit = [], n;
      while ((n = w.nextNode())) if (/التوقيع\s*[:：]?\s*(…{2,}|\.{4,}|_{5,})/.test(n.nodeValue) && !n.parentNode.closest(".fill,input,textarea")) hit.push(n);
      hit.forEach(function (t) {
        var parts = t.nodeValue.split(/(التوقيع\s*[:：]?\s*)(?:…{2,}|\.{4,}|_{5,})/), f = document.createDocumentFragment();
        parts.forEach(function (x, i) {
          if (i % 2 === 0) { if (x) f.appendChild(document.createTextNode(x)); return; }
          f.appendChild(document.createTextNode(x)); var sp = document.createElement("span"); sp.className = "fill sig"; sp.textContent = "……………"; f.appendChild(sp);
        });
        t.parentNode.replaceChild(f, t);
      });
    });
  }
  function esigApply(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.ownerDocument === document || root === document.body) esigDots(root);
    esigTidy(root);
    var v = esigGet(), nm = esigPrincipal();
    [].forEach.call(root.querySelectorAll(".fill.sig"), function (sp) {
      var on = sp.classList.contains("esig");
      if (v && esigIsMgr(sp, nm)) {
        if (on && sp.firstChild && sp.firstChild.getAttribute && sp.firstChild.getAttribute("src") === v.src) return;
        sp.classList.add("esig"); sp.textContent = "";
        var im = (sp.ownerDocument || document).createElement("img"); im.src = v.src; im.alt = "توقيع مدير المدرسة"; sp.appendChild(im);
      } else if (on) { sp.classList.remove("esig"); sp.textContent = "……………"; }
    });
  }
  window.__srSig = esigApply;
  /* previews built inside the page (letters, decisions…) */
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      var tg = m.target && m.target.closest && m.target.closest(".lprev");
      if (tg) { esigApply(tg); return; }
      [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && (n.matches(".fill.sig, .lprev") || n.querySelector(".fill.sig, .lprev"))) esigApply(n.matches(".fill.sig") ? n.parentNode : n); });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  function openEsig() {
    var cur = esigRaw(), nm = esigPrincipal();
    var m = modal('<h2 class="srx-mt">التوقيع الإلكتروني لمدير المدرسة</h2>' +
      '<p class="srp-hint">يظهر تلقائيًا مكان «التوقيع» الخاص بمدير المدرسة' + (nm ? " (" + esc(nm) + ")" : "") + ' في القرارات والخطابات والمحاضر عند المعاينة والطباعة والتنزيل. يُحفظ على هذا الجهاز فقط.</p>' +
      (cur && cur.src ? '<div class="srp-esig-cur"><span>التوقيع الحالي:</span><img alt="التوقيع الحالي" src="' + esc(cur.src) + '"></div>' : "") +
      '<div class="srp-tabs" role="tablist"><button type="button" role="tab" data-tab="draw" aria-selected="true">رسم بالقلم أو الإصبع</button><button type="button" role="tab" data-tab="up" aria-selected="false">صورة من الجهاز</button><button type="button" role="tab" data-tab="lib" aria-selected="false">المحفوظة</button></div>' +
      '<div data-pane="draw"><canvas class="srp-pad" width="720" height="260" aria-label="مساحة التوقيع"></canvas><button class="srx-btn" type="button" data-clear>مسح</button></div>' +
      '<div data-pane="up" hidden><label class="srx-btn">اختيار صورة<input type="file" accept="image/png,image/jpeg,image/webp" hidden data-file></label><p class="srp-hint">يُفضّل صورة بخلفية شفافة (PNG). تُصغَّر الصورة وتبقى على جهازك.</p><img class="srp-previmg" alt="" hidden></div>' +
      '<div data-pane="lib" hidden><div class="srp-lib"></div></div>' +
      '<label class="srp-chk"><input type="checkbox" data-on' + (!cur || cur.on !== false ? " checked" : "") + '> إظهاره في المستندات</label>' +
      '<p class="srp-hint" data-msg role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-save>حفظ</button>' + (cur ? '<button class="srx-btn" type="button" data-rm>حذف التوقيع</button>' : "") + '<button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el, pad = el.querySelector(".srp-pad"), g = pad.getContext("2d"), drawn = false, up = null, pick = null, tab = "draw", msg = el.querySelector("[data-msg]");
    g.lineWidth = 3.2; g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#0b2a6b";
    var last = null, xy = function (e) { var R = pad.getBoundingClientRect(); return [(e.clientX - R.left) * pad.width / R.width, (e.clientY - R.top) * pad.height / R.height]; };
    pad.addEventListener("pointerdown", function (e) { last = xy(e); try { pad.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
    pad.addEventListener("pointermove", function (e) { if (!last) return; var p = xy(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; drawn = true; });
    pad.addEventListener("pointerup", function () { last = null; });
    el.querySelector("[data-clear]").onclick = function () { g.clearRect(0, 0, pad.width, pad.height); drawn = false; };
    el.querySelector("[data-file]").onchange = function () {
      var fl = this.files && this.files[0]; if (!fl) return;
      if (fl.size > 8e6) { msg.textContent = "الصورة كبيرة جدًا (أكثر من ٨ ميغابايت)."; return; }
      var rd = new FileReader(); rd.onload = function () {
        prShrink(rd.result, 700, "image/png").then(function (s) { up = s; var i = el.querySelector(".srp-previmg"); i.src = s; i.hidden = false; msg.textContent = ""; })
          .catch(function () { msg.textContent = "تعذّر قراءة الصورة."; });
      }; rd.readAsDataURL(fl);
    };
    prMeta("lib", []).then(function (lib) {
      var box = el.querySelector(".srp-lib"); lib = lib.filter(function (q) { return q.kind === "sig"; });
      box.innerHTML = lib.length ? lib.map(function (it) { return '<button type="button" class="srp-libi" data-lib="' + esc(it.id) + '"><img alt="" src="' + esc(it.src) + '"><small>توقيع</small></button>'; }).join("") : '<p class="srp-hint">لا توجد تواقيع محفوظة من «السجلات والنماذج» بعد.</p>';
      box.onclick = function (e) {
        var b = e.target.closest("[data-lib]"); if (!b) return;
        var it = lib.filter(function (q) { return q.id === b.getAttribute("data-lib"); })[0]; pick = it && it.src;
        [].forEach.call(box.querySelectorAll("[data-lib]"), function (q) { q.classList.toggle("on", q === b); });
      };
    });
    el.querySelector(".srp-tabs").onclick = function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.getAttribute("data-tab");
      [].forEach.call(el.querySelectorAll("[data-tab]"), function (q) { q.setAttribute("aria-selected", q === b); });
      [].forEach.call(el.querySelectorAll("[data-pane]"), function (q) { q.hidden = q.getAttribute("data-pane") !== tab; });
    };
    var put = function (v) { try { if (v) localStorage.setItem(ESIG_KEY, JSON.stringify(v)); else localStorage.removeItem(ESIG_KEY); } catch (e) { msg.textContent = "تعذّر الحفظ على هذا الجهاز."; return false; } esigApply(document.body); return true; };
    el.querySelector("[data-save]").onclick = function () {
      var on = el.querySelector("[data-on]").checked;
      var src = tab === "draw" ? (drawn ? prTrim(pad) : null) : tab === "up" ? up : pick;
      if (!src && !(cur && cur.src)) { msg.textContent = tab === "draw" ? "ارسم التوقيع أولًا." : tab === "up" ? "اختر صورة أولًا." : "اختر من المحفوظة أولًا."; return; }
      if (put({ src: src || cur.src, on: on, at: Date.now() })) { m.close(); toast(on ? "✓ حُفظ التوقيع الإلكتروني وسيظهر في المستندات" : "✓ حُفظ التوقيع، وإظهاره في المستندات متوقف"); }
    };
    var rm = el.querySelector("[data-rm]"); if (rm) rm.onclick = function () { if (put(null)) { m.close(); toast("حُذف التوقيع الإلكتروني من هذا الجهاز"); } };
  }
  window.__srEsig = openEsig;

  /* ---- export & print (pdf-lib): the original pages, with what was entered drawn over them ---- */
  var prFontP = null;
  function prFont() { if (!prFontP) prFontP = document.fonts && document.fonts.load ? document.fonts.load('400 40px "IBM Plex Sans Arabic"').catch(function () {}) : Promise.resolve(); return prFontP; }
  function prTextImg(txt, wPt, hPt, fs, align, multi, color) {
    var S = 4, c = document.createElement("canvas"); c.width = Math.max(4, Math.ceil(wPt * S)); c.height = Math.max(4, Math.ceil(hPt * S));
    var g = c.getContext("2d"), pad = 1.5 * S, size = fs * S;
    g.fillStyle = color || "#111827"; g.direction = "rtl"; g.textBaseline = "middle";
    var font = function (s) { g.font = "400 " + s + 'px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'; };
    font(size);
    var raw = String(txt).split(/\r?\n/), W = c.width - 2 * pad, lines;
    var wrap = function () {   /* lines at the current size; null if a single word is wider than the box */
      var out = [], ok = true;
      raw.forEach(function (ln) {
        var cur = "";
        ln.split(/\s+/).forEach(function (w) {
          if (g.measureText(w).width > W) ok = false;
          var t = cur ? cur + " " + w : w;
          if (g.measureText(t).width > W && cur) { out.push(cur); cur = w; } else cur = t;
        });
        out.push(cur);
      });
      return ok ? out : null;
    };
    if (multi) {
      for (;;) {
        lines = wrap();
        if (lines && lines.length * size * 1.3 <= c.height) break;
        if (size <= 4 * S) { lines = lines || raw; break; }
        size -= S / 4; font(size);
      }
    } else {
      lines = [raw.join(" ")];
      while (g.measureText(lines[0]).width > W && size > 4 * S) { size -= S / 4; font(size); }
    }
    var lh = size * 1.3, top = multi ? Math.max(lh / 2, (c.height - lh * lines.length) / 2 + lh / 2) : c.height / 2;
    g.textAlign = align === "c" ? "center" : "right";
    var x = align === "c" ? c.width / 2 : c.width - pad;
    lines.forEach(function (ln, k) { g.fillText(ln, x, top + k * lh); });
    return c.toDataURL("image/png");
  }
  function prImgSize(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok([i.width, i.height]); }; i.onerror = function () { ok([1, 1]); }; i.src = src; }); }
  function prImageValue(value) { return typeof value === "string" && /^data:image\/(png|jpeg);base64,/i.test(value); }
  function prParseRange(s, max) {
    var out = [], seen = {};
    prDigits(s).split(/[,،\s]+/).forEach(function (part) {
      var m = /^(\d+)(?:-(\d+))?$/.exec(part); if (!m) return;
      var a = +m[1], b = m[2] ? +m[2] : a; if (a > b) { var t = a; a = b; b = t; }
      for (var i = Math.max(1, a); i <= Math.min(max, b); i++) if (!seen[i]) { seen[i] = 1; out.push(i); }
    });
    return out;
  }
  /* items for a file's pages: [{ n, c }] — copies: "cur" (the copy open in the viewer), "first", or "all" (every copy with data, else the first) */
  function prItems(id, pages, copies, cur) {
    if (copies !== "all") return Promise.resolve(pages.map(function (n) { return { n: n, c: copies === "cur" && cur ? cur : "1" }; }));
    return Promise.all(pages.map(function (n) { return prCopies(id, n); })).then(function (cs) {
      var out = [];
      pages.forEach(function (n, i) { cs[i].forEach(function (cp) { out.push({ n: n, c: cp.c }); }); });
      return out;
    });
  }
  /* mode: fill (entered data, unspecified letterhead) · blank (no data, unspecified letterhead) · orig (pages unchanged)
     groups: [{ id, items: [{ n, c }] }] → bytes of one PDF */
  function prBuild(groups, mode) {
    return Promise.all([prPdfLib(), prManifest(), prFont()]).then(function (a) {
      var L = a[0], man = a[1];
      if (mode === "orig" && groups.length === 1 && groups[0].items.length === man[groups[0].id].pages.length && groups[0].items.every(function (item, index) { return item.n === index + 1; }))
        return prGetBytes(groups[0].id, true).then(function (b) { return new Uint8Array(b); });
      return L.PDFDocument.create().then(function (out) {
        var head = prHead(mode === "fill" || mode === "school"), chain = Promise.resolve();
        groups.forEach(function (gr) {
          chain = chain.then(function () {
            var mf = man[gr.id], items = gr.items;
            return Promise.all([prGetBytes(gr.id, mode === "orig").then(function (b) { return L.PDFDocument.load(b, { updateMetadata: false }); }),
              Promise.all(items.map(function (it) { return mode === "fill" ? prLoad(gr.id, it.n, it.c) : {}; })),
              Promise.all(items.map(function (it) { return mode === "fill" ? prTpl(gr.id, it.n) : null; }))]).then(function (b) {
              var src = b[0], vals = b[1], tpls = b[2];
              var indices = items.map(function (it) { return it.n - 1; });
              var repeated = indices.some(function (index, position) { return indices.indexOf(index) < position; });
              var pages = repeated ? Promise.all(indices.map(function (index) { return out.copyPages(src, [index]).then(function (copy) { return copy[0]; }); })) : out.copyPages(src, indices);
              return pages.then(function (cp) {
                var jobs = [];
                cp.forEach(function (pg, k) {
                  out.addPage(pg);
                  if (mode === "orig") return;
                  var p = mf.pages[items[k].n - 1], cb = pg.getCropBox(), X = function (x) { return cb.x + x; }, Y = function (y, h) { return cb.y + cb.height - y - h; };
                  ["school", "region"].forEach(function (key) {
                    var bx = p.head[key]; if (!bx) return;
                    var x = bx[0] - 18, y = bx[1] - 2, w = bx[2] + 20, h = bx[3] + 6;   /* room for a longer name, aligned right like the letterhead */
                    pg.drawRectangle({ x: X(x), y: Y(y, h), width: w, height: h, color: L.rgb(1, 1, 1) });
                    if (head[key]) jobs.push(out.embedPng(prTextImg(head[key], w, h, bx[3] * 0.62, "r", false, "#000")).then(function (im) { pg.drawImage(im, { x: X(x), y: Y(y, h), width: w, height: h }); }));
                  });
                  if (mode !== "fill") return;
                  var v = vals[k] || {};
                  prFields(p, tpls[k]).forEach(function (x) {
                    var fl = x.r, val = v[x.k]; if (val === "" || val == null || val === false) return;
                    if (fl[4] === "c") {
                      var s = Math.min(fl[2], fl[3]), cx = X(fl[0]) + fl[2] / 2, cy = Y(fl[1], fl[3]) + fl[3] / 2, th = Math.max(0.8, s / 9), col = L.rgb(0.07, 0.09, 0.15);
                      pg.drawLine({ start: { x: cx - s * 0.32, y: cy }, end: { x: cx - s * 0.08, y: cy - s * 0.26 }, thickness: th, color: col });
                      pg.drawLine({ start: { x: cx - s * 0.08, y: cy - s * 0.26 }, end: { x: cx + s * 0.34, y: cy + s * 0.3 }, thickness: th, color: col });
                      return;
                    }
                    if ((fl[4] === "sig" || fl[4] === "img") && prImageValue(val)) {
                      jobs.push(Promise.all([/^data:image\/png/.test(val) ? out.embedPng(val) : out.embedJpg(val), prImgSize(val)]).then(function (q) {
                        var s = Math.min(fl[2] / q[1][0], fl[3] / q[1][1]), w = q[1][0] * s, h = q[1][1] * s;
                        pg.drawImage(q[0], { x: X(fl[0]) + (fl[2] - w) / 2, y: Y(fl[1], fl[3]) + (fl[3] - h) / 2, width: w, height: h });
                      }));
                      return;
                    }
                    if (fl[4] === "dt" || fl[4] === "date") pg.drawRectangle({ x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3], color: L.rgb(1, 1, 1) });   /* the printed «/  /» gives way to the date written */
                    jobs.push(out.embedPng(prTextImg(val, fl[2], fl[3], prFs(fl), fl[4] === "t" || fl[4] === "dt" || fl[4] === "date" || fl[4] === "num" ? "c" : "r", fl[4] === "m")).then(function (im) {
                      pg.drawImage(im, { x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3] });
                    }));
                  });
                });
                return Promise.all(jobs);
              });
            });
          });
        });
        return chain.then(function () {
          out.setTitle(groups.length === 1 ? man[groups[0].id].name : "السجلات والنماذج"); out.setCreator("السجلات المدرسية"); out.setProducer("السجلات المدرسية");
          return out.save();
        });
      });
    });
  }
  /* ZIP (stored, no compression: PDFs are already compressed) */
  var prCrcT = null;
  function prCrc(b) {
    if (!prCrcT) { prCrcT = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; prCrcT[n] = c >>> 0; } }
    var x = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) x = prCrcT[(x ^ b[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0;
  }
  function prZip(files) {   /* [{ name, data: Uint8Array }] → Blob */
    var enc = new TextEncoder(), parts = [], cen = [], off = 0, d = new Date();
    var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var nm = enc.encode(f.name), crc = prCrc(f.data), h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
      h.setUint32(14, crc, true); h.setUint32(18, f.data.length, true); h.setUint32(22, f.data.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(h, nm, f.data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
      c.setUint32(16, crc, true); c.setUint32(20, f.data.length, true); c.setUint32(24, f.data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
      cen.push(c, nm); off += 30 + nm.length + f.data.length;
    });
    var size = cen.reduce(function (a, x) { return a + x.byteLength; }, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(cen, [e]), { type: "application/zip" });
  }
  var PR_MODES = '<fieldset class="srp-fs"><legend>نوع النسخة</legend>' +
    '<label><input type="radio" name="prm" value="fill" checked> معبأة بالبيانات المدخلة وبيانات المدرسة</label>' +
    '<label><input type="radio" name="prm" value="school"> فارغة للتعبئة اليدوية مع بيانات المدرسة في الترويسة</label>' +
    '<label><input type="radio" name="prm" value="blank"> فارغة للتعبئة اليدوية دون بيانات المدرسة</label>' +
    '<label><input type="radio" name="prm" value="orig"> الملف الأصلي دون أي تعديل (بترويسته الأصلية)</label>' +
    '<p class="srp-hint">النسخة الفارغة لا تحذف شيئًا من بياناتك المحفوظة. بيانات المدرسة تُؤخذ من «بيانات المدرسة»، وإن لم تُعبّأ بقيت النقاط.</p></fieldset>';
  var PR_SUFFIX = { fill: "", school: " - فارغ للتعبئة", blank: " - فارغ", orig: " - الأصلي" };
  function prSafe(s) { return String(s).replace(/[\\/:*?"<>|]+/g, "-").trim(); }
  function prDeliver(el, btn, blob, name, ext) {
    var msg = el.querySelector("#prMsg");
    if (btn === "pr" && ext === "pdf") prPrint(blob, msg);
    else { saveFile(name, blob, ext); msg.textContent = "✓ جُهّز الملف."; }
  }
  function prBusy(el, on) { [].forEach.call(el.querySelectorAll("[data-go]"), function (x) { x.disabled = on; }); }
  function prExport(f, n) {
    if (PV) prFlush(PV);
    var cur = PV && PV.n === n ? PV.c : "1";
    var m = modal('<h2 class="srx-mt">تصدير أو طباعة · ' + esc(f[1]) + "</h2>" + PR_MODES +
      '<fieldset class="srp-fs"><legend>الصفحات</legend>' +
        (n ? '<label><input type="radio" name="prs" value="page" checked> هذه الصفحة (' + AR(n) + ")</label>" : "") +
        '<label><input type="radio" name="prs" value="range"' + (n ? "" : " checked") + '> صفحات محددة: <input type="text" id="prR" class="srx-field" placeholder="مثال: ١-٥، ٨، ١٢" dir="ltr" style="width:12em"></label>' +
        '<label><input type="radio" name="prs" value="all"> الملف كاملًا (' + AR(f[2]) + " صفحة)</label></fieldset>" +
      '<fieldset class="srp-fs" data-fillonly><legend>نسخ النموذج</legend>' +
        (n ? '<label><input type="radio" name="prc" value="cur" checked> النسخة المفتوحة الآن</label>' : '<label><input type="radio" name="prc" value="first" checked> النسخة الأولى من كل صفحة</label>') +
        '<label><input type="radio" name="prc" value="all"> كل نسخ كل صفحة، متتالية</label></fieldset>' +
      '<fieldset class="srp-fs"><legend>شكل الملف</legend><label><input type="radio" name="pro" value="one" checked> ملف PDF واحد</label><label><input type="radio" name="pro" value="zip"> ملف PDF لكل صفحة، مجمّعة في ملف ZIP</label></fieldset>' +
      '<p class="srp-hint" id="prMsg" role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-go="dl">تنزيل</button><button class="srx-btn" type="button" data-go="pr">طباعة</button><button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el, r = el.querySelector("#prR");
    var sync = function () { var fill = el.querySelector("[name=prm]:checked").value === "fill"; el.querySelector("[data-fillonly]").hidden = !fill; var zip = el.querySelector("[name=pro]:checked").value === "zip"; el.querySelector('[data-go="pr"]').disabled = zip; };
    el.addEventListener("change", sync); sync();
    r.addEventListener("focus", function () { el.querySelector("[name=prs][value=range]").checked = true; });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]"); if (!b || b.disabled) return;
      var mode = el.querySelector("[name=prm]:checked").value, sc = el.querySelector("[name=prs]:checked").value, msg = el.querySelector("#prMsg");
      var cps = mode === "fill" ? el.querySelector("[name=prc]:checked").value : "first", zip = el.querySelector("[name=pro]:checked").value === "zip";
      var pages = sc === "page" ? [n] : sc === "all" ? Array.from({ length: f[2] }, function (_, i) { return i + 1; }) : prParseRange(r.value, f[2]);
      if (!pages.length) { msg.textContent = "اكتب أرقام الصفحات، مثل: ١-٥، ٨"; r.focus(); return; }
      prBusy(el, true); msg.textContent = "جارٍ تجهيز " + cnt(pages.length, PAGES) + "…";
      var base = f[1] + (pages.length === f[2] ? "" : " - " + (pages.length === 1 ? "صفحة " + pages[0] : "صفحات مختارة")) + PR_SUFFIX[mode];
      prItems(f[0], pages, cps, cur).then(function (items) {
        if (!zip) return prBuild([{ id: f[0], items: items }], mode).then(function (bytes) { prDeliver(el, b.getAttribute("data-go"), new Blob([bytes], { type: "application/pdf" }), base, "pdf"); });
        var files = [], chain = Promise.resolve();
        items.forEach(function (it, i) {
          chain = chain.then(function () {
            msg.textContent = "جارٍ تجهيز الملف " + AR(i + 1) + " من " + AR(items.length) + "…";
            return prBuild([{ id: f[0], items: [it] }], mode).then(function (bytes) {
              files.push({ name: prSafe(f[1] + " - صفحة " + it.n + (it.c !== "1" ? " - نسخة " + it.c : "") + PR_SUFFIX[mode]) + ".pdf", data: bytes });
            });
          });
        });
        return chain.then(function () { prDeliver(el, "dl", prZip(files), base, "zip"); });
      }).catch(function () { msg.textContent = "تعذّر تجهيز الملف. أعد المحاولة."; }).then(function () { prBusy(el, false); sync(); });
    });
  }
  function prExportMulti() {
    var m = modal('<h2 class="srx-mt">تصدير من عدة مجالات</h2>' +
      '<fieldset class="srp-fs"><legend>المجالات</legend>' + PDF_FILES.map(function (f) { return '<label><input type="checkbox" name="prd" value="' + f[0] + '"> ' + esc(f[1]) + " (" + AR(f[2]) + " صفحة)</label>"; }).join("") + "</fieldset>" +
      PR_MODES +
      '<fieldset class="srp-fs"><legend>شكل الملف</legend><label><input type="radio" name="pro" value="one" checked> ملف PDF واحد يجمعها بالترتيب</label><label><input type="radio" name="pro" value="zip"> ملف PDF لكل مجال، مجمّعة في ملف ZIP</label></fieldset>' +
      '<p class="srp-hint" id="prMsg" role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-go="dl">تنزيل</button><button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el;
    el.querySelector("[data-go]").onclick = function () {
      var ids = [].map.call(el.querySelectorAll("[name=prd]:checked"), function (x) { return x.value; }), msg = el.querySelector("#prMsg");
      if (!ids.length) { msg.textContent = "اختر مجالًا واحدًا على الأقل."; return; }
      var mode = el.querySelector("[name=prm]:checked").value, zip = el.querySelector("[name=pro]:checked").value === "zip";
      prBusy(el, true); msg.textContent = "جارٍ التجهيز…";
      Promise.all(ids.map(function (id) { var f = prFile(id); return prItems(id, Array.from({ length: f[2] }, function (_, i) { return i + 1; }), "first").then(function (items) { return { id: id, items: items }; }); })).then(function (groups) {
        if (!zip) return prBuild(groups, mode).then(function (bytes) { prDeliver(el, "dl", new Blob([bytes], { type: "application/pdf" }), "السجلات والنماذج - " + AR(ids.length) + " مجالات" + PR_SUFFIX[mode], "pdf"); });
        var files = [], chain = Promise.resolve();
        groups.forEach(function (g, i) {
          chain = chain.then(function () {
            msg.textContent = "جارٍ تجهيز " + prFile(g.id)[1] + " (" + AR(i + 1) + " من " + AR(groups.length) + ")…";
            return prBuild([g], mode).then(function (bytes) { files.push({ name: prSafe(prFile(g.id)[1] + PR_SUFFIX[mode]) + ".pdf", data: bytes }); });
          });
        });
        return chain.then(function () { prDeliver(el, "dl", prZip(files), "السجلات والنماذج" + PR_SUFFIX[mode], "zip"); });
      }).catch(function () { msg.textContent = "تعذّر تجهيز الملف. أعد المحاولة."; }).then(function () { prBusy(el, false); });
    };
  }
  function prPrint(blob, msg) {
    var u = URL.createObjectURL(blob), fr = document.getElementById("srpPrint");
    if (fr) fr.remove();
    fr = document.createElement("iframe"); fr.id = "srpPrint"; fr.className = "srp-print"; fr.title = "طباعة"; fr.src = u;
    fr.onload = function () {
      try { fr.contentWindow.focus(); fr.contentWindow.print(); msg.textContent = "✓ فُتحت نافذة الطباعة."; }
      catch (e) { open(u, "_blank"); msg.textContent = "فُتح الملف في نافذة جديدة؛ اطبعه منها."; }
    };
    document.body.appendChild(fr);
  }

  /* ---- backup: own copy, and inside the site's main backup (tools/build-extras.py adds the calls) ---- */
  function prDump() {
    return Promise.all([prAllOf("vals"), prAllOf("meta"), prAllOf("tpl")]).then(function (a) {
      var o = { v: 2, vals: {}, meta: {}, tpl: {} };
      a[0].forEach(function (x) { o.vals[x.k] = x.r; }); a[1].forEach(function (x) { o.meta[x.k] = x.r; }); a[2].forEach(function (x) { o.tpl[x.k] = x.r; });
      return o;
    });
  }
  /* merge: per key, the newer one wins; nothing on this device is removed. Lists (favourites, saved signatures, copies) are joined. */
  function prMerge(d) {
    if (!d) return Promise.resolve({ add: 0, upd: 0, keep: 0 });
    var inc = { vals: d.vals || {}, meta: d.meta || {}, tpl: d.tpl || {} };
    if (Array.isArray(d.vals)) { inc.vals = {}; d.vals.forEach(function (x) { if (x && typeof x.k === "string" && x.v) inc.vals[x.k] = { v: x.v, t: x.t || 0 }; }); }   /* stage-one file */
    var n = { add: 0, upd: 0, keep: 0 };
    var one = function (store) {
      return prAllOf(store).then(function (cur) {
        var have = {}; cur.forEach(function (x) { have[x.k] = x.r; });
        return prTx(store, "readwrite", function (s) {
          Object.keys(inc[store]).forEach(function (k) {
            var x = inc[store][k], h = have[k]; if (!x || typeof x !== "object") return;
            if (!h) { s.put(x, k); n.add++; return; }
            if (store === "meta" && Array.isArray(x.x) && Array.isArray(h.x)) {
              var key = function (it) { return typeof it === "string" ? it : it.id || it.c; }, seen = {}, out = [];
              h.x.concat(x.x).forEach(function (it) { var q = key(it); if (!seen[q]) { seen[q] = 1; out.push(it); } });
              s.put({ x: out, t: Math.max(x.t || 0, h.t || 0) }, k); n.upd++; return;
            }
            if ((x.t || 0) > (h.t || 0)) { s.put(x, k); n.upd++; } else n.keep++;
          });
        });
      });
    };
    return one("vals").then(function () { return one("meta"); }).then(function () { return one("tpl"); }).then(function () { return n; });
  }
  window.__srPdfBk = function () { return prDump().then(function (o) { return Object.keys(o.vals).length || Object.keys(o.meta).length || Object.keys(o.tpl).length ? o : undefined; }); };
  window.__srPdfRs = function (d) { return prMerge(d).then(function (n) { if (PV) { PV = null; pdfPage(true); } return n; }); };
  function prBackup() {
    prDump().then(function (o) {
      o.app = "sr-pdfrec"; o.at = new Date().toISOString();
      saveFile("تعبئة السجلات والنماذج - نسخة", new Blob([JSON.stringify(o)], { type: "application/json" }), "json");
      toast("✓ نُزّلت نسخة من التعبئة (" + cnt(Object.keys(o.vals).length, PAGES) + ")");
    }).catch(function () { toast("تعذّر قراءة البيانات"); });
  }
  function prRestore() {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = function () {
      var fl = inp.files && inp.files[0]; if (!fl) return;
      fl.text().then(function (t) {
        var d = JSON.parse(t);
        if (d && d.app === "school-records" && d.pdfrec) d = d.pdfrec;   /* the site's main backup file */
        else if (!d || d.app !== "sr-pdfrec") throw new Error("bad");
        return prMerge(d).then(function (n) { toast("✓ استُرجعت النسخة: " + AR(n.add) + " جديدة، " + AR(n.upd) + " محدّثة، " + AR(n.keep) + " أحدث على جهازك فبقيت"); pdfPage(true); });
      }).catch(function () { toast("الملف لا يحوي تعبئة للسجلات والنماذج"); });
    };
    inp.click();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#srxPdf [data-cp], #srxDoms [data-cp]"); if (t) { var r0 = /#pdf\/(\w+)\/(\d+)/.exec(t.getAttribute("href")); if (r0) prSt.copyOf[r0[1] + "/" + r0[2]] = t.getAttribute("data-cp"); }
    var fb = e.target.closest && e.target.closest("#srxPdf [data-prf]");
    if (fb) { prSt.filter = fb.getAttribute("data-prf"); var bx = document.getElementById("srxPdf"), rr = prRoute(); if (bx && rr && rr.id) prFilter(bx, prFile(rr.id)); return; }
    var eb = e.target.closest && e.target.closest("#srxPdf [data-pre]");
    if (eb && PV) {
      var ea = eb.getAttribute("data-pre");
      if (ea === "done") prEditToggle(PV, false); else if (ea === "del") prEditDel(PV); else if (ea === "dup") prEditDup(PV);
      else if (ea === "un") prEditUndo(PV, true); else if (ea === "re") prEditUndo(PV, false); else if (ea === "reset") prEditReset(PV);
      return;
    }
    var b = e.target.closest && e.target.closest("#srxPdf [data-prx]"); if (!b) return;
    var a = b.getAttribute("data-prx"), r = prRoute(), f = r && prFile(r.id);
    if (a === "bk") return prBackup();
    if (a === "rs") return prRestore();
    if ((a === "exm" || a === "ex") && prLocked()) return;
    if (a === "exm") return prExportMulti();
    if (a === "ex" && f) return prExport(f, r.n);
    if (!PV) return;
    if (a === "zi" || a === "zo") { var z = prSt.zoom || 1; z = a === "zi" ? Math.min(3, z + 0.25) : Math.max(0.5, z - 0.25); prSt.zoom = z === 1 ? 0 : z; prRender(PV); }
    else if (a === "fit") { prSt.zoom = 0; prRender(PV); }
    else if (a === "mode") { if (PV.edit) prEditToggle(PV, false); PV.preview = !PV.preview; prMode(PV); }
    else if (a === "show") { prSt.show = !prSt.show; prMode(PV); }
    else if (a === "un") prUndo(PV, true);
    else if (a === "re") prUndo(PV, false);
    else if (a === "sv") { PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة على هذا الجهاز"); }); }
    else if (a === "fav") prToggleFav(PV);
    else if (a === "cnew") prNewCopy(PV);
    else if (a === "cdel") prDelCopy(PV);
    else if (a === "edit") prEditToggle(PV, !PV.edit);
  });
  document.addEventListener("keydown", function (e) {
    if (!PV || !document.getElementById("srpOv") || !(e.ctrlKey || e.metaKey)) return;
    if (/^s$/i.test(e.key)) { e.preventDefault(); PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة"); }); }
  });

  /* ---------- 16) App shell: service registry, sidebar, top bar, command palette, service hub, home, settings, theme ----------
     Source: src/shell.js (styles: src/shell.css). tools/build-extras.py inserts this file into extras.js, inside its closure,
     so it shares the helpers above (SR, esc, AR, modal, toast, jget/jset, favourites, recent pages, licence, install…).
     Nothing here changes the app's data: preferences are kept under sr-x-* keys in localStorage. */

  /* ---- 16a) Icons: the app's own line icons (SR("ee")) plus a few for the shell ---- */
  var SVG = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var UI = {
    menu: SVG('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    search: SVG('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    home: SVG('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    grid: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
    star: SVG('<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
    starOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/></svg>',
    clock: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    gear: SVG('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 1.6),
    moon: SVG('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    sun: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'),
    chev: SVG('<path d="m9 6 6 6-6 6" transform="matrix(-1 0 0 1 24 0)"/>'),
    down: SVG('<path d="m6 9 6 6 6-6"/>'),
    up: SVG('<path d="m6 15 6-6 6 6"/>'),
    x: SVG('<path d="M6 6l12 12M18 6 6 18"/>'),
    plus: SVG('<path d="M12 5v14M5 12h14"/>'),
    pin: SVG('<path d="M9 4h6l-1 5 3 3v2H7v-2l3-3zM12 14v6"/>'),
    side: SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M15 4.5v15"/>'),
    doc: SVG('<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z" transform="translate(-.5 0)"/><path d="M13.5 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/>'),
    text: SVG('<path d="M4 18 9 6l5 12M6 14h6M15 18l3-7 3 7M16 16h4"/>'),
    key: SVG('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>'),
    app: SVG('<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'),
    sync: SVG('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>'),
    chat: SVG('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/>'),
    trash: SVG('<path d="M4.5 7h15M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    qr: SVG('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>'),
    mic: SVG('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3"/>'),
    logo: SVG('<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/>', 1.7)
  };
  /* the design kit's line icons (img/icons/school/*.svg), drawn inline so each takes the colour of its place (gold in the sidebar, green on cards) */
  var KSV = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var KIT = {
    home: KSV('<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),
    grid: KSV('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    folder: KSV('<path d="M3 6h7l2 3h9v11H3z"/>'),
    flag: KSV('<path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-5h4v5M9 11h1m4 0h1"/>'),
    teach: KSV('<path d="m2 8 10-5 10 5-10 5zM6 10v6q6 5 12 0v-6M22 8v8"/>'),
    klass: KSV('<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>'),
    cal: KSV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1m3 0h1"/>'),
    minutes: KSV('<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/>'),
    plan: KSV('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 9-9m-5 0v5h5"/>'),
    kpi: KSV('<path d="M3 21h18M5 21V12h4v9m2 0V8h4v13m2 0V3h4v18"/>'),
    evid: KSV('<path d="M3 6h7l2 3h9v11H3zM8 14l3 3 5-5"/>'),
    star: KSV('<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>'),
    layers: KSV('<path d="m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5"/>'),
    check: KSV('<path d="m5 12 5 5L20 7"/>'),
    doc: KSV('<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>'),
    restore: KSV('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2"/>'),
    arrow: KSV('<path d="M20 12H4m7-7-7 7 7 7"/>'),
    screen: KSV('<rect x="4" y="3" width="16" height="13" rx="2"/><path d="M2 20h20M10 7l5 3-5 3z"/>'),
    book: KSV('<path d="M12 6Q7 2 3 4v15q5-2 9 2 4-4 9-2V4q-4-2-9 2v15"/>'),
    full: KSV('<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>'),
    backup: KSV('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2"/>')
  };
  function kicon(k) { return KIT[k] || icon(k); }
  function appIcon(k) { var ee = SR("ee") || {}; return String(ee[k] || ee.blank || UI.doc).replace(/\s(width|height)="[\d.]+"/g, ""); }
  function icon(k) { return UI[k] || appIcon(k); }

  /* ---- 16a2) SchoolIcon: one place that maps every service, section and record to a soft-3D asset from
     img/school-3d/ (relative path, so it works under /school-sejelat/ on GitHub Pages and inside the desktop app).
     New icons: drop the .webp in img/school-3d/, add its name to S3D_TILES (or S3D_ART), then map ids below. ---- */
  var S3D_DIR = "img/school-3d/";   /* the seven domain pictures (S3D_ART) are shared with the home cards in img/school/ */
  var S3D_TILES = { home: 1, services: 1, records: 1, "school-management": 1, teachers: 1, students: 1, calendar: 1, teams: 1, quality: 1, reports: 1, portfolio: 1,
    online: 1, bell: 1, star: 1, moon: 1, settings: 1, filter: 1, search: 1, view: 1, add: 1, edit: 1, "delete": 1, share: 1, print: 1, download: 1, restore: 1 };
  var S3D_ART = { administration: 1, "school-environment": 1, "teaching-learning": 1, "learning-outcomes": 1, "procedural-guide": 1, "supporting-records": 1, "distance-learning": 1 };
  var S3D_OP = { administration: 1, "school-environment": 1, "distance-learning": 1 };   /* cut with a fixed background: shown inside a light frame */
  /* the record domains (#pdf/<id>) use the large domain art */
  var S3D_REC = { admin: "administration", environment: "school-environment", teaching: "teaching-learning", outcomes: "learning-outcomes",
    support: "supporting-records", procedures: "procedural-guide", distance: "distance-learning" };
  var S3D_CAT = { lead: "school-management", records: "records", teachers: "teachers", students: "students", sched: "calendar", committees: "teams",
    plan: "quality", reports: "reports", achieve: "portfolio", support: "settings", mine: "star" };
  /* services: by id first (exact meaning), then by the service's own line icon, then by its section */
  var S3D_ID = { attendance: "calendar", staffatt: "calendar", clsatt: "calendar", absmap: "calendar", timetable: "calendar", periods: "calendar", duty: "calendar",
    cover: "calendar", calendar: "calendar", occasions: "calendar", students: "students", stu360: "students", teacher: "teachers", svisit: "teachers",
    committees: "teams", minutes: "teams", cagenda: "teams", pmeet: "teams", plan: "quality", aplan: "quality", cplan: "quality", hplan: "quality", guide: "quality",
    reports: "reports", kpi: "reports", monthly: "reports", portfolio: "portfolio", evidence: "portfolio", tachieve: "portfolio", tree: "portfolio",
    backup: "restore", esign: "edit", merge: "restore", yearend: "restore", chglog: "restore", "school-info": "school-management", setup: "settings", tools: "services",
    letters: "edit", corresp: "records", morning: "bell", board: "bell", screen: "view", tbooks: "records", lrc: "records", exams: "records", examwork: "records" };
  var S3D_LINE = { clipList: "records", users: "students", trend: "reports", book: "records", calendar: "calendar", fileText: "records", checkSq: "quality",
    fileChart: "reports", calCheck: "calendar", present: "reports", trophy: "star", compass: "quality", sparkles: "star", map: "quality", bulb: "star",
    barChart: "reports", archive: "records", fileCheck: "portfolio", target: "quality", logout: "calendar", userCheck: "calendar", seat: "students",
    hourglass: "calendar", clipCheck: "quality", userSwap: "calendar", idCard: "students", heart: "students", sun: "bell", inbox: "records", gift: "star",
    bus: "students", chat: "share", steth: "students", listCheck: "quality", award: "star", pencil: "edit", layers: "records", network: "teams", dice: "star",
    heat: "reports", eye: "view", shieldAlert: "bell", star: "star", mail: "share", alert: "bell", msgSquare: "share", smile: "students", lifebuoy: "teams",
    flag: "school-management", utensils: "services", firstaid: "students", syringe: "students", calGrid: "calendar", bell: "bell", party: "star",
    rocket: "quality", pulse: "reports", activity: "reports", gauge: "reports", folderStar: "portfolio", image: "portfolio", crown: "star", tree: "portfolio",
    building: "school-management", wand: "settings", download: "download", merge: "restore", key: "settings", monitor: "download", sync: "restore",
    grid4: "services", help: "search", tv: "view", zap: "star", mic: "share", filePen: "edit", fileAlert: "bell", megaphone: "bell", news: "records",
    monCheck: "view", userPlus: "add", bookOpen: "records", flask: "services", library: "records", wallet: "reports", shieldCheck: "quality", wrench: "settings",
    history: "restore", teach: "teachers", klass: "students", cal: "calendar", minutes: "teams", plan: "quality", kpi: "reports", full: "school-management", report: "reports", dash: "services", card: "students", evid: "portfolio", backup: "restore", app: "download", folder: "records", grid: "services" };
  function s3dKey(x) {
    if (!x) return "services";
    if (typeof x === "string") return S3D_TILES[x] || S3D_ART[x] ? x : S3D_LINE[x] || S3D_CAT[x] || "services";
    if (x.kind === "record") { var rid = String(x.id || "").replace(/^pdf-/, ""); if (S3D_REC[rid]) return S3D_REC[rid]; }
    if (x.id && S3D_ID[x.id]) return S3D_ID[x.id];
    var m = metaOf(x); if (m && m[2] && S3D_LINE[m[2]]) return S3D_LINE[m[2]];
    if (x.ic && S3D_LINE[x.ic]) return S3D_LINE[x.ic];
    return S3D_CAT[x.cat] || "services";
  }
  var S3D_PX = { btn: 22, nav: 30, svc: 52, lg: 64, dom: 120 };
  /* schoolIcon(key or service, size, label?): decorative by default (aria-hidden); pass a label when the icon stands alone.
     If a file is missing, the line icon underneath shows instead (see the capture «error» listener below). */
  function schoolIcon(x, size, label, fb) {
    var k = s3dKey(x), px = S3D_PX[size] || +size || 30, art = !!S3D_ART[k];
    var line = fb || (typeof x === "string" ? kicon(x) : x ? svcIcon(x) : UI.doc);
    return '<span class="sx3 sx3-' + (S3D_PX[size] ? size : "c") + (art ? " art" : "") + (S3D_OP[k] ? " op" : "") + '" style="--sx:' + px + 'px"' +
      (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + ">" +
      '<img src="' + (art ? "img/school/" : S3D_DIR) + k + '.webp" alt="" width="' + px + '" height="' + px + '" loading="lazy" decoding="async" draggable="false">' +
      '<i class="sx3-fb">' + line + "</i></span>";
  }
  document.addEventListener("error", function (e) {
    var t = e.target; if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("sx3")) t.parentNode.classList.add("bad");
  }, true);

  /* ---- 16b) Service registry: one list of every service, built from the app's own data ---- */
  var CATS = [
    { k: "lead", t: "الإدارة والقيادة المدرسية", s: "الإدارة المدرسية", d: "صباح المدير والقرارات والخطابات والزيارات الإشرافية والتشغيل", ic: "flag", tone: 1 },
    { k: "records", t: "السجلات والنماذج", s: "السجلات والنماذج", d: "سجلات المعايير بترويسة المدرسة والتاريخ الهجري، جاهزة للطباعة", ic: "folder", tone: 3 },
    { k: "teachers", t: "شؤون المعلمين", s: "شؤون المعلمين", d: "التحضير والدرجات والاختبارات وأدوات الفصل وحضور المنسوبين", ic: "teach", tone: 2 },
    { k: "students", t: "شؤون الطلاب", s: "شؤون الطلاب", d: "الطلاب والحضور والسلوك والتوجيه والنشاط والصحة المدرسية", ic: "klass", tone: 5 },
    { k: "sched", t: "الجداول والانتظار", s: "الجداول المدرسية", d: "الجدول المدرسي والانتظار والمناوبة وتوقيت الحصص والتقويم", ic: "cal", tone: 1 },
    { k: "committees", t: "اللجان والفرق", s: "اللجان والفرق", d: "تشكيل اللجان والفرق ومحاضر الاجتماعات ولجان الاختبارات", ic: "minutes", tone: 4 },
    { k: "plan", t: "التخطيط والجودة", s: "التخطيط والجودة", d: "الخطة التشغيلية ودليل المعايير والخطط السنوية والاستبانات", ic: "plan", tone: 6 },
    { k: "reports", t: "التقارير والإحصاءات", s: "التقارير والتحليل", d: "تحليل التقارير ومؤشرات الأداء والتقارير الدورية", ic: "kpi", tone: 2 },
    { k: "achieve", t: "الإنجاز والشواهد", s: "ملفات الإنجاز", d: "ملف الإنجاز ومكتبة الشواهد والتكريم", ic: "evid", tone: 3 },
    { k: "support", t: "الأدوات المساندة", s: "الأدوات المساندة", d: "النسخ الاحتياطي والمساعدة والتحفيز والأنشطة المدرسية", ic: "wand", tone: 5 }
  ];
  var CAT_OF = {};
  [["lead", "tasks morning visitfile mfollow letters corresp account certs budget noorf chglog yearend safety assets transfer bus tbooks board messages newsletter lab lrc ask"],
   ["teachers", "staffatt svisit pdplan workshops teacher grades testbank testgen itemanalysis diag autocorr lstyles strategies myday mprep weekprep curric lomap cmap seats picker exit qcal classroom peer clsatt clsfollow absmap"],
   ["students", "students hwfollow parrep risk psheet pfollow attendance behavior permits remedial enrich stu360 points stuprog pmeet pledges counsel casestudy referrals talk supcards tracks orient gclass climate discaward cmorning impmap canteen firstaid hcamp hmsg clinic clubs volunteer contests trips activity transfer tbooks"],
   ["sched", "duty cover periods calendar occasions timetable"],
   ["committees", "committees minutes cagenda exams examwork"],
   ["plan", "plan guide survey ideas aplan cplan hplan"],
   ["reports", "reports kpi monthly wsum areport crep hreport present impact"],
   ["achieve", "portfolio evidence honorboard improve stucert tachieve"],
   ["records", "full"],
   ["support", "backup setup help news quiz countdown compete screen radio greet school-info tools"]
  ].forEach(function (g) { g[1].split(" ").forEach(function (id) { if (!CAT_OF[id]) CAT_OF[id] = g[0]; }); });
  var APPCAT = { "الطلاب والانضباط": "students", "الاختبارات والطلاب": "students", "الجداول والتنظيم": "sched", "السجلات والملفات": "records",
    "التقارير والملفات": "reports", "أدوات المعلم": "teachers", "للمعلم في الفصل": "teachers", "التواصل": "lead", "رسائل ونشرات": "lead",
    "المتابعة والتحليل": "reports", "المتعة والتحفيز": "support", "الأنشطة والمناسبات": "sched", "المساعدة": "support",
    "التوجيه والنشاط والصحة": "students", "أدوات إضافية": "support" };
  /* main pages that are not in the app's tool list */
  var CORE = [
    ["#school-info", "بيانات المدرسة", "تظهر في ترويسة كل صفحة وكل ملف طباعة: اسم المدرسة وإدارة التعليم والعام الدراسي.", "support", "full", "بيانات مدرسه شعار مدير اسم"],
    ["#timetable", "الجدول المدرسي", "المواد وعدد حصصها لكل صف، وإسنادها للمعلمين، وتوليد الجدول الأسبوعي تلقائيًا.", "sched", "cal", "جدول حصص توزيع نصاب"],
    ["#committees", "اللجان والفرق", "أسماء أعضاء اللجان وفرق العمل، تظهر تلقائيًا في قرارات التشكيل والتكليف بالسجلات.", "committees", "minutes", "لجنه لجان فريق تشكيل اعضاء"],
    ["#reports", "تحليل التقارير", "ارفع تقرير التقويم أو نافس أو القدرات والتحصيلي، فيصدر تقرير بالنتائج وخطة تحسين.", "reports", "report", "تقرير تحليل نافس قدرات تحصيلي تقويم ذاتي"],
    ["#tools", "أدوات المدرسة حسب الدور", "صفحة الأدوات مرتبة في أقسام بحسب دورك في المدرسة.", "support", "dash", "ادوات"]
  ];
  /* tools added by this file's extras (they open a window instead of a page) */
  var ACTIONS = [
    ["cards", "بطاقات الطلاب وماسح التأخر", "اطبع بطاقة برمز لكل طالب، وامسح بطاقات المتأخرين بكاميرا الجوال.", "students", "card"],
    ["tree", "شجرة الإنجاز", "صورة لإنجاز مدرستك: ورقة لكل سجل تخضرّ مع إنجازه، جاهزة للمشاركة.", "achieve", "evid"],
    ["esign", "التوقيع الإلكتروني لمدير المدرسة", "ارسم توقيع المدير أو ارفعه ليظهر تلقائيًا في القرارات والخطابات والمحاضر.", "support", "filePen"],
    ["merge", "دمج نسختين احتياطيتين", "اجمع عمل أكثر من جهاز في ملف واحد.", "support", "backup"],
    ["lic", "الاشتراك والتفعيل", "تجربة مجانية ٣٠ يومًا، ثم اشتراك لكل مدرسة برمز واحد لكل أجهزتها.", "support", "key"],
    ["install", "تثبيت البرنامج على الجهاز", "أيقونة على جهازك تفتح السجلات في نافذة مستقلة وتعمل دون إنترنت.", "support", "app"],
    ["update", "تحديث البرنامج", "تحقّق من وجود إصدار أحدث لبرنامج سطح المكتب.", "support", "sync"]
  ];
  var SHORT = { "#timetable": "تنظيم الحصص الدراسية", "#cover": "إدارة حصص الانتظار", "#hub-records": "إنشاء وطباعة السجلات", "#portfolio": "توثيق الأعمال والشواهد",
    "#committees": "تشكيل اللجان والفرق", "#reports": "تحليل التقارير والنتائج", "#attendance": "تسجيل الغياب والتأخر", "#duty": "توزيع المناوبة والإشراف",
    "#morning": "ملخص يومك في دقيقة", "#visitfile": "جاهزية الزيارة الإشرافية", "#weekprep": "تحضير أسبوعك", "#grades": "رصد الدرجات", "#curric": "توزيع المنهج على الأسابيع",
    "#letters": "قرارات وخطابات جاهزة", "#minutes": "محاضر الاجتماعات", "#behavior": "المخالفات السلوكية", "#school-info": "ترويسة كل السجلات", "#backup": "حفظ بياناتك ونقلها" };

  function norm(s) {
    return String(s || "").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").toLowerCase().replace(/\s+/g, " ").trim();
  }
  var REG = null;
  function registry() {
    if (REG) return REG;
    var list = [], seen = {}, syn = {};
    TOOLS.forEach(function (t) { syn[t[0]] = t[2]; });
    syn["#backup"] = (syn["#backup"] || "") + " عمل جماعي دمج منسوبين";
    function add(x) { if (seen[x.h]) return; seen[x.h] = 1; x.kw = (syn[x.h] || "") + " " + (x.std || "") + " " + (x.kw || ""); x.n = norm(x.t); x.nd = norm(x.d + " " + x.kw); list.push(x); }
    CORE.forEach(function (c) { add({ h: c[0], id: c[0].slice(1), t: c[1], d: c[2], cat: c[3], ic: c[4], kw: c[5], kind: "page" }); });
    (SR("oe") || []).forEach(function (t) { if (t[0] === "full") return; add({ h: "#" + t[0], id: t[0], t: t[2], d: t[3] || "", cat: CAT_OF[t[0]] || APPCAT[t[4]] || "support", ic: t[1], kind: "tool" }); });
    ACTIONS.forEach(function (a) {
      if (a[0] === "update" && !window.__srApp) return;
      if (a[0] === "install" && isInstalled()) return;
      add({ h: "srx:" + a[0], act: a[0], id: a[0], t: a[1], d: a[2], cat: a[3], ic: a[4], kind: "action" });
    });
    /* السجلات والنماذج: the school's original PDF files (section 17). The earlier HTML records (#r-*) and
       «الملف الشامل» are no longer listed; their addresses still open, and nothing saved in them is removed. */
    PDF_FILES.forEach(function (f) { add({ h: "#pdf/" + f[0], id: "pdf-" + f[0], t: f[1], d: AR(f[2]) + " صفحة من الملف الأصلي، تُعبّأ وتُصدَّر وتُطبع", np: f[2], cat: "records", ic: f[3], kind: "record", kw: "سجل سجلات نموذج نماذج pdf" }); });
    if (list.length > 60) REG = list;   /* the app's data is ready: keep it */
    return list;
  }
  function byHash(h) { var r = registry(); for (var i = 0; i < r.length; i++) if (r[i].h === h) return r[i]; return null; }
  function catOf(k) { for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i]; return null; }
  function inCat(k) { return registry().filter(function (x) { return x.cat === k; }); }
  function role() { var Q = SR("Q"); return (Q && Q("hubrole", "")) || ""; }
  function forRole(x) {   /* suggested for the chosen role (ordering only: nothing is hidden) */
    var r = role(), ci = SR("ci");
    if (!r || r === "all" || typeof ci !== "function" || x.kind !== "tool") return false;
    try { return !!ci(r, [x.id]); } catch (e) { return false; }
  }
  /* Arabic number–noun agreement: ١ خدمة واحدة · ٢ خدمتان · ٣–١٠ خدمات · ١١+ خدمة */
  var SVC = ["خدمة واحدة", "خدمتان", "خدمات", "خدمة"], RECS = ["سجل واحد", "سجلان", "سجلات", "سجلًا"], RES = ["نتيجة واحدة", "نتيجتان", "نتائج", "نتيجة"];
  function cnt(n, w) { var m = n % 100; return n === 1 ? w[0] : n === 2 ? w[1] : AR(n) + " " + (m >= 3 && m <= 10 ? w[2] : w[3]); }
  function catCount(k) { var n = inCat(k).length; return cnt(n, k === "records" ? RECS : SVC); }
  function schoolName() { var s = ((SR("B") || {}).settings || {}).school || ""; return /^\s*(اسم المدرسة)?\s*$/.test(s) ? "" : s.trim(); }
  function tone(x) { var c = catOf(x.cat); return c ? c.tone : 1; }
  function itemIcon(x) { return schoolIcon(x, "svc"); }
  function linkAttrs(x) { return x.act ? 'href="#" data-srx="' + x.act + '"' : 'href="' + esc(x.h) + '"'; }
  function runAction(a) { ({ esign: function () { window.__srEsig && window.__srEsig(); }, cards: openCards, tree: openTree, merge: openMerge, lic: openLicense, install: openInstall, update: openUpdate }[a] || function () {})(); }
  function go(h) {
    if (/^srx:/.test(h)) return runAction(h.slice(4));
    if ((location.hash || "#") === h) { scrollTo({ top: 0, behavior: "smooth" }); return; }
    location.hash = h === "#" ? "" : h;
  }

  /* ---- 16c) Search: Arabic-aware (diacritics, alef forms, ta marbuta), partial words, ranked ---- */
  function words(q) {
    return norm(q).split(/[\s،,.؟?!«»"()\-]+/).filter(Boolean).map(function (w) { return w.length > 3 ? w.replace(/^(وال|بال|كال|فال|لل|ال)/, "") : w; });
  }
  function scoreOf(x, ws) {
    var s = 0;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], st = stem(w);
      if (x.n.indexOf(w) === 0) s += 6;
      else if ((" " + x.n).indexOf(" " + w) >= 0 || x.n.indexOf("ال" + w) >= 0) s += 5;
      else if (x.n.indexOf(w) >= 0) s += 3;
      else if (st.length >= 3 && x.n.indexOf(st) >= 0) s += 2;
      else if (x.nd.indexOf(w) >= 0 || (st.length >= 3 && x.nd.indexOf(st) >= 0)) s += 1;
      else return 0;
    }
    return s + (x.kind === "record" ? 0 : 0.3) + (forRole(x) ? 0.2 : 0);
  }
  function search(q, kinds) {
    var ws = words(q); if (!ws.length) return [];
    return registry().map(function (x) { return [scoreOf(x, ws), x]; }).filter(function (p) { return p[0] > 0 && (!kinds || kinds.indexOf(p[1].kind) >= 0); })
      .sort(function (a, b) { return b[0] - a[0] || a[1].t.length - b[1].t.length; }).map(function (p) { return p[1]; });
  }
  function hl(text, q) {
    var t = String(text || ""), ws = words(q).filter(function (w) { return w.length >= 2; });
    if (!ws.length) return esc(t);
    var D = "[ً-ٰٟـ]*", MAP = { "ا": "[اأإآٱ]", "ه": "[هة]", "ي": "[يىئ]", "و": "[وؤ]" };
    var re = new RegExp("(" + ws.map(function (w) { return w.split("").map(function (c) { return (MAP[c] || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) + D; }).join(""); }).join("|") + ")", "gi");
    var out = "", last = 0, m;
    while ((m = re.exec(t))) { if (!m[0]) { re.lastIndex++; continue; } out += esc(t.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>"; last = m.index + m[0].length; }
    return out + esc(t.slice(last));
  }
  function fullSearch(q) {   /* the app's own search through every page's content */
    var i = document.getElementById("q"); if (!i) return;
    i.value = q; i.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---- 16d) Command palette (Ctrl K / ⌘K / "/") ---- */
  var cmd = null, MAC = /Mac|iPhone|iPad/.test(navigator.platform || "");
  var KEY = MAC ? "⌘K" : "Ctrl K";
  function optRow(id, x, q, sub) {
    return '<div class="srx-opt" role="option" id="srxO' + id + '" data-h="' + esc(x.h) + '" aria-selected="false"><span class="ic ic3">' + schoolIcon(x, "nav") + '</span><span class="tx"><b>' + hl(x.t, q) +
      "</b><small>" + esc(sub || ((catOf(x.cat) || {}).t || "") + (x.d ? " · " + x.d : "")) + '</small></span><span class="go">فتح ↵</span></div>';
  }
  function openPalette(initial) {
    if (cmd) { cmd.input.focus(); return; }
    var prev = document.activeElement;
    var ov = document.createElement("div");
    ov.className = "srx-cmd-ov"; ov.setAttribute("data-srx-free", "");
    ov.innerHTML = '<div class="srx-cmd" role="dialog" aria-modal="true" aria-label="البحث الشامل"><div class="srx-cmd-in">' + UI.search +
      '<input type="search" id="srxCmdQ" role="combobox" aria-expanded="true" aria-controls="srxCmdList" aria-autocomplete="list" placeholder="ابحث عن خدمة أو سجل، أو اكتب ما تريد إنجازه…" autocomplete="off" enterkeyhint="go">' +
      '<button type="button" class="srx-ib" data-x aria-label="إغلاق البحث">' + UI.x + '</button></div><div class="srx-cmd-list" id="srxCmdList" role="listbox" aria-label="النتائج"></div>' +
      '<div class="srx-cmd-foot"><span><kbd>↑</kbd><kbd>↓</kbd>للتنقل</span><span><kbd>Enter</kbd>للفتح</span><span><kbd>Esc</kbd>للإغلاق</span></div></div>';
    document.body.appendChild(ov);
    var input = ov.querySelector("input"), list = ov.querySelector(".srx-cmd-list"), items = [], sel = 0;
    function close() {
      ov.remove(); cmd = null; document.removeEventListener("keydown", trap, true);
      if (prev && prev.focus && document.contains(prev)) try { prev.focus({ preventScroll: true }); } catch (e) {}
    }
    function trap(e) { if (e.key === "Tab" && cmd) { e.preventDefault(); input.focus(); } }
    function render() {
      var q = input.value.trim(), html = "", n = 0;
      var grp = function (title, rows) { if (!rows.length) return; html += '<div class="srx-cmd-g" role="presentation">' + title + "</div>" + rows.join(""); };
      if (!q) {
        var fav = favs().slice(0, 5).map(function (f) { var x = byHash(f.h) || { h: f.h, t: f.t, ic: "star", cat: "" }; return optRow(n++, x, "", "المفضلة"); });
        var rec = jget(REC_KEY).slice(0, 5).map(function (r) { var x = byHash(r.h) || { h: r.h, t: r.t, ic: "clock", cat: "" }; return optRow(n++, x, "", "آخر استخدام · " + ago(r.at)); });
        grp("المفضلة", fav); grp("آخر استخدام", rec);
        grp("الأقسام", CATS.map(function (c) { return optRow(n++, { h: "#hub-" + c.k, t: c.t, ic: c.ic }, "", catCount(c.k) + " · " + c.d); }));
      } else {
        var cats = CATS.filter(function (c) { var ws = words(q), cn = norm(c.t + " " + c.s); return ws.every(function (w) { return cn.indexOf(w) >= 0; }); });
        var svc = search(q, ["tool", "page", "action"]), recs = search(q, ["record"]);
        var shown = {}; svc.concat(recs).forEach(function (x) { shown[x.h] = 1; });
        var task = taskMatches(q).map(function (t) { return byHash(t[0]); }).filter(function (x) { return x && !shown[x.h]; });
        grp("الأقسام", cats.map(function (c) { return optRow(n++, { h: "#hub-" + c.k, t: c.t, ic: c.ic }, q, catCount(c.k)); }));
        grp("الخدمات", svc.slice(0, 8).map(function (x) { return optRow(n++, x, q); }));
        grp("السجلات", recs.slice(0, 6).map(function (x) { return optRow(n++, x, q, x.std || "سجل"); }));
        grp("خدمات تناسب ما تريد إنجازه", task.slice(0, 4).map(function (x) { return optRow(n++, x, q); }));
        if (!n) html += '<p class="srx-cmd-empty">لا توجد خدمة أو سجل باسم «' + esc(q) + '». جرّب كلمة أقصر، أو ابحث في محتوى الصفحات:</p>';
        html += '<div class="srx-cmd-g" role="presentation">البحث في المحتوى</div><div class="srx-opt" role="option" id="srxO' + (n++) + '" data-act="find" data-q="' + esc(q) + '" aria-selected="false"><span class="ic">' + UI.search +
          '</span><span class="tx"><b>ابحث عن «' + esc(q) + '» داخل كل السجلات والصفحات</b><small>بحث في نصوص السجلات والأدوات</small></span><span class="go">فتح ↵</span></div>';
        if (!svc.length && !recs.length && !task.length) grp("خدمات مقترحة", quickList().slice(0, 4).map(function (x) { return optRow(n++, x, ""); }));
      }
      list.innerHTML = html;
      items = [].slice.call(list.querySelectorAll("[role=option]")); sel = 0; mark();
    }
    function mark() {
      items.forEach(function (el, i) { el.setAttribute("aria-selected", i === sel ? "true" : "false"); });
      if (items[sel]) { input.setAttribute("aria-activedescendant", items[sel].id); items[sel].scrollIntoView({ block: "nearest" }); }
    }
    function choose(o) {
      var act = o.getAttribute("data-act"), h = o.getAttribute("data-h"), q = o.getAttribute("data-q");
      close();
      if (act === "find") fullSearch(q); else go(h);
    }
    var t0;
    input.addEventListener("input", function () { clearTimeout(t0); t0 = setTimeout(render, 40); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); mark(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
      else if (e.key === "Home" && !input.value) { sel = 0; mark(); }
      else if (e.key === "Enter") { e.preventDefault(); clearTimeout(t0); if (t0) render(); if (items[sel]) choose(items[sel]); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    });
    list.addEventListener("click", function (e) { var o = e.target.closest("[role=option]"); if (o) choose(o); });
    list.addEventListener("mousemove", function (e) { var o = e.target.closest("[role=option]"), i = items.indexOf(o); if (o && i !== sel) { sel = i; mark(); } });
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) close(); });
    ov.querySelector("[data-x]").onclick = close;
    document.addEventListener("keydown", trap, true);
    cmd = { input: input, close: close };
    input.value = initial || ""; render(); input.focus();
  }

  /* ---- 16e) Favourites (with pinning) and recent use ---- */
  function favs() { var f = jget(FAV_KEY); return f.filter(function (x) { return x.pin; }).concat(f.filter(function (x) { return !x.pin; })); }
  function setFav(h, on) {
    var f = jget(FAV_KEY).filter(function (x) { return x.h !== h; }), x = byHash(h);
    if (on) f.unshift({ h: h, t: x ? x.t : pageTitle() });
    jset(FAV_KEY, f.slice(0, 40)); paintFav(); paintShell(); refreshMine();
    toast(on ? "أُضيف إلى المفضلة" : "أُزيل من المفضلة");
  }
  function setPin(h) {
    var f = jget(FAV_KEY), on = false;
    f.forEach(function (x) { if (x.h === h) { x.pin = !x.pin; on = x.pin; } });
    jset(FAV_KEY, f); paintShell(); refreshMine();
    toast(on ? "ثُبّت في القائمة الجانبية" : "أُلغي التثبيت");
  }
  function clearRecent() { jset(REC_KEY, []); refreshMine(); toast("مُسح سجل الاستخدام"); }
  function favStar(x) {
    var on = isFav(x.h);
    return '<button type="button" class="srx-star" data-srxstar="' + esc(x.h) + '" aria-pressed="' + on + '" aria-label="' + (on ? "إزالة من المفضلة: " : "إضافة إلى المفضلة: ") + esc(x.t) + '">' + (on ? UI.starOn : UI.star) + "</button>";
  }
  function mineLists(full) {
    var f = favs(), r = jget(REC_KEY), lim = full ? 40 : 6;
    var fl = f.length ? '<ul class="srx-mlist">' + f.slice(0, lim).map(function (x) {
      var it = byHash(x.h);
      return '<li><a href="' + esc(x.h) + '">' + (x.pin ? UI.pin : (it ? schoolIcon(it, "nav") : UI.star)) + '<span class="t">' + esc(it ? it.t : x.t) + "</span></a>" +
        '<button type="button" class="srx-ib' + (x.pin ? " on" : "") + '" data-srxpin="' + esc(x.h) + '" aria-pressed="' + !!x.pin + '" aria-label="' + (x.pin ? "إلغاء التثبيت" : "تثبيت في القائمة الجانبية") + '" title="' + (x.pin ? "إلغاء التثبيت" : "تثبيت في القائمة الجانبية") + '">' + UI.pin + "</button>" +
        (full ? '<button type="button" class="srx-ib" data-srxunfav="' + esc(x.h) + '" aria-label="إزالة من المفضلة" title="إزالة من المفضلة">' + UI.x + "</button>" : "") + "</li>";
    }).join("") + "</ul>" : '<p class="srx-empty">اضغط ☆ بجانب أي خدمة، أو «أضف إلى المفضلة» أعلى أي صفحة، لتجدها هنا دائمًا.</p>';
    var rl = r.length ? '<ul class="srx-mlist">' + r.slice(0, lim).map(function (x) {
      var it = byHash(x.h);
      return '<li><a href="' + esc(x.h) + '">' + (it ? schoolIcon(it, "nav") : UI.clock) + '<span class="t">' + esc(it ? it.t : x.t) + "</span><small>" + ago(x.at) + "</small></a>" +
        (isFav(x.h) ? "" : '<button type="button" class="srx-ib" data-srxstar="' + esc(x.h) + '" aria-pressed="false" aria-label="إضافة إلى المفضلة" title="إضافة إلى المفضلة">' + UI.star + "</button>") + "</li>";
    }).join("") + "</ul>" : '<p class="srx-empty">ستظهر هنا آخر الخدمات والسجلات التي فتحتها.</p>';
    return '<div class="srx-mine"><div class="srx-card srx-mcol"><h3><span>' + UI.starOn + "المفضلة</span>" + (full ? "" : '<a class="srx-link" href="#hub-mine">إدارة</a>') + "</h3>" + fl + "</div>" +
      '<div class="srx-card srx-mcol"><h3><span>' + UI.clock + "آخر استخدام</span>" + (r.length ? '<button type="button" class="srx-link" data-srxclear>مسح السجل</button>' : "") + "</h3>" + rl + "</div></div>";
  }
  function refreshMine() {
    var m = document.getElementById("srxMine"); if (m) m.innerHTML = mineLists(m.getAttribute("data-full") === "1");
    [].forEach.call(document.querySelectorAll("[data-srxstar].srx-star"), function (b) {
      var h = b.getAttribute("data-srxstar"), on = isFav(h); b.setAttribute("aria-pressed", on); b.innerHTML = on ? UI.starOn : UI.star;
    });
  }

  /* ---- 16f) Quick actions: per role by default, customisable ---- */
  var QK = "sr-x-quick";
  var QDEF = ["#timetable", "#cover", "#hub-records", "#portfolio", "#committees", "#reports"];
  function quickDefault() {
    var Hs = SR("Hs") || {}, r = Hs[role()], out = [];
    if (r && r.a) r.a.forEach(function (a) { out.push(a[0]); });
    QDEF.forEach(function (h) { if (out.indexOf(h) < 0) out.push(h); });
    return out.slice(0, 6);
  }
  function quickHashes() { var q = jget(QK); return q.length ? q : quickDefault(); }
  function quickItem(h) {
    if (h === "#hub-records") return { h: h, t: "السجلات المدرسية", d: "", cat: "records", ic: "folder" };
    if (/^#hub-/.test(h)) { var c = catOf(h.slice(5)); return c ? { h: h, t: c.t, d: c.d, cat: c.k, ic: c.ic } : null; }
    return byHash(h);
  }
  function quickList() { return quickHashes().map(quickItem).filter(Boolean); }
  function quickHTML() {
    return '<section class="srx-sec" id="srxQuick" data-srx-free aria-labelledby="srxQuickT"><div class="srx-sech"><div><h2 id="srxQuickT">ماذا تريد أن تنجز اليوم؟</h2></div>' +
      '<button type="button" class="srx-btn sm ghost" data-srxquick>' + UI.gear + "تخصيص</button></div>" +
      '<div class="srx-qgrid">' + quickList().map(function (x, i) {
        return "<a class=\"srx-qcard\" " + linkAttrs(x) + '>' + schoolIcon(x, "svc") + '<span class="srx-tx"><b>' + esc(x.t) + "</b><small>" + esc(SHORT[x.h] || shortOf(x)) + "</small></span></a>";
      }).join("") + "</div></section>";
  }
  function openQuickEditor() {
    var cur = quickHashes().slice();
    var m = modal('<div class="srx-set"><h2>تخصيص «ماذا تريد أن تنجز اليوم؟»</h2><p class="srx-sub">رتّب الخدمات التي تستخدمها كثيرًا، أو أضف غيرها (حتى ٩ خدمات).</p>' +
      '<ul class="srx-qed" id="srxQed"></ul><div class="srx-fieldw">' + UI.search + '<input class="srx-field" id="srxQf" type="search" placeholder="أضف خدمة: اكتب اسمها…" autocomplete="off"></div><div class="srx-qadd" id="srxQadd" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxQsave">حفظ</button><button class="srx-btn" id="srxQreset">استعادة الافتراضي</button><button class="srx-btn" data-close>إلغاء</button></div></div>');
    var ul = m.el.querySelector("#srxQed"), add = m.el.querySelector("#srxQadd"), f = m.el.querySelector("#srxQf");
    function paint() {
      ul.innerHTML = cur.map(function (h, i) {
        var x = quickItem(h); if (!x) return "";
        return '<li><span>' + esc(x.t) + '</span><button type="button" class="srx-ib" data-up="' + i + '" aria-label="تقديم ' + esc(x.t) + '"' + (i ? "" : " disabled") + ">" + UI.up + '</button><button type="button" class="srx-ib" data-dn="' + i + '" aria-label="تأخير ' + esc(x.t) + '"' + (i < cur.length - 1 ? "" : " disabled") + ">" + UI.down +
          '</button><button type="button" class="srx-ib" data-rm="' + i + '" aria-label="إزالة ' + esc(x.t) + '">' + UI.x + "</button></li>";
      }).join("");
    }
    function results() {
      var q = f.value.trim(); if (!q) { add.hidden = true; return; }
      var r = search(q).filter(function (x) { return cur.indexOf(x.h) < 0; }).slice(0, 8);
      add.hidden = false;
      add.innerHTML = r.length ? r.map(function (x) { return '<button type="button" data-add="' + esc(x.h) + '">' + esc(x.t) + " <small>" + esc((catOf(x.cat) || {}).t || "") + "</small></button>"; }).join("") : '<p class="srx-empty" style="padding:10px 12px">لا توجد نتائج.</p>';
    }
    f.addEventListener("input", results);
    m.el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var i;
      if (b.hasAttribute("data-up")) { i = +b.getAttribute("data-up"); cur.splice(i - 1, 0, cur.splice(i, 1)[0]); paint(); }
      else if (b.hasAttribute("data-dn")) { i = +b.getAttribute("data-dn"); cur.splice(i + 1, 0, cur.splice(i, 1)[0]); paint(); }
      else if (b.hasAttribute("data-rm")) { cur.splice(+b.getAttribute("data-rm"), 1); paint(); }
      else if (b.hasAttribute("data-add")) { if (cur.length >= 9) return toast("الحد الأقصى ٩ خدمات"); cur.push(b.getAttribute("data-add")); f.value = ""; results(); paint(); f.focus(); }
      else if (b.id === "srxQreset") { cur = quickDefault(); paint(); }
      else if (b.id === "srxQsave") { jset(QK, cur.join() === quickDefault().join() ? [] : cur); m.close(); repaintHome(); toast("✓ حُفظ ترتيب الخدمات السريعة"); }
    });
    paint();
  }

  /* ---- 16g) Home ---- */
  function isHome() { return !location.hash || location.hash === "#"; }
  function dates() {
    var d = new Date(), out = [];
    try { out.push(new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d)); } catch (e) {}
    try { out.push(new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-arab", { day: "numeric", month: "long", year: "numeric" }).format(d) + "م"); } catch (e) {}
    return out;
  }
  function heroHTML() {
    var s = schoolName(), h = new Date().getHours();
    return '<section class="srx-hero" id="srxHero" data-srx-free aria-labelledby="srxHeroT"><div class="srx-hero-tx">' +
      '<p class="srx-kick"><span>' + (h < 12 ? "صباح الخير" : "مساء الخير") + "</span>" + dates().map(function (x) { return '<span class="dot" aria-hidden="true"></span><span>' + esc(x) + "</span>"; }).join("") + "</p>" +
      '<h1 id="srxHeroT">مرحبًا بك في السجلات المدرسية</h1>' +
      '<p class="srx-hero-d">إدارة وتنظيم السجلات والنماذج لجميع مجالات العمل المدرسي</p>' +
      (s ? '<p class="srx-hero-school"><span class="srx-chip">' + esc(s) + "</span></p>" : "") + "</div>" +
      '<div class="srx-hero-art"><img src="img/school/hero-school.webp" alt="" width="684" height="158" decoding="async" fetchpriority="high"></div></section>';
  }

  /* ---- 16g1) Record domains on the home page: totals and progress come from what was entered in «السجلات والنماذج»
     (prSummary: a page counts as complete when it is marked «مكتمل» or «مؤرشف», as started once it holds data or a status). ---- */
  var DOM_ART = { admin: "administration", environment: "school-environment", teaching: "teaching-learning", outcomes: "learning-outcomes",
    support: "supporting-records", procedures: "procedural-guide", distance: "distance-learning" };
  var DOM_IC = { admin: "doc", environment: "doc", teaching: "teach", outcomes: "kpi", support: "evid", procedures: "doc", distance: "screen" };
  var DOM_OPAQUE = { admin: 1, environment: 1, distance: 1 };   /* cut from the reference with their white ground: framed softly */
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function statHTML(ic, id, label) {
    return '<div class="srx-stat"><span class="srx-stat-ic">' + KIT[ic] + '</span><span class="srx-stat-tx"><b id="' + id + '">…</b><small>' + label + "</small></span></div>";
  }
  function statsHTML() {
    var tot = PDF_FILES.reduce(function (a, f) { return a + f[2]; }, 0);
    return '<section class="srx-stats" id="srxStats" data-srx-free aria-label="ملخص إنجاز السجلات والنماذج">' +
      '<div class="srx-stat"><span class="srx-stat-ic">' + KIT.grid + '</span><span class="srx-stat-tx"><b>' + AR(PDF_FILES.length) + "</b><small>إجمالي المجالات</small></span></div>" +
      '<div class="srx-stat"><span class="srx-stat-ic">' + KIT.layers + '</span><span class="srx-stat-tx"><b>' + AR(tot) + "</b><small>إجمالي الصفحات</small></span></div>" +
      statHTML("check", "srxStDone", "الصفحات المكتملة") + statHTML("doc", "srxStLeft", "الصفحات المتبقية") +
      '<div class="srx-stat srx-stat-ring"><span class="srx-ring" id="srxStRing" style="--p:0" role="img" aria-label="نسبة الإنجاز الكلية"></span><span class="srx-stat-tx"><b id="srxStPct">…</b><small>نسبة الإنجاز الكلية</small></span></div>' +
      '<a class="srx-btn pri srx-stats-go" href="#hub-reports">' + KIT.kpi + "<span>التقارير والإحصائيات</span>" + KIT.arrow + "</a></section>";
  }
  function domsHTML() {
    return '<section class="srx-sec srx-doms" id="srxDoms" data-srx-free aria-labelledby="srxDomsT"><div class="srx-domh">' +
      '<h2 id="srxDomsT"><span class="srx-domh-ic">' + KIT.layers + "</span>المجالات المدرسية</h2>" +
      '<div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srpQ" placeholder="ابحث فيما عبّأته: اسم، رقم، عبارة…" autocomplete="off" aria-label="ابحث فيما عبّأته في السجلات"></div>' +
      '<a class="srx-btn srx-restore" href="#backup">' + KIT.restore + "<span>استرجاع نسخة احتياطية</span></a></div>" +
      '<span class="srx-count" id="srpQN" role="status"></span><div id="srpRes"></div>' +
      '<div class="srx-dgrid">' + PDF_FILES.map(function (f) {
        return '<a class="srx-dom" href="#pdf/' + f[0] + '" data-dom="' + f[0] + '"><span class="srx-dom-tx">' +
          '<span class="srx-dom-h"><span class="srx-dom-ic">' + kicon(DOM_IC[f[0]] || "doc") + "</span><b>" + esc(f[1]) + "</b></span>" +
          '<span class="srx-dom-meta"><span>' + AR(f[2]) + ' صفحة</span><span class="dot" aria-hidden="true"></span><span data-dst>…</span></span>' +
          '<span class="srx-dom-prog"><span class="srx-dom-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="نسبة إنجاز ' + esc(f[1]) + '"><i class="st"></i><i class="dn"></i></span><span class="srx-dom-pct" data-dpct>٠٪</span></span>' +
          '<span class="srx-dom-go">استعراض السجلات' + KIT.arrow + "</span></span>" +
          '<span class="srx-dom-art' + (DOM_OPAQUE[f[0]] ? " op" : "") + '"><img src="img/school/' + DOM_ART[f[0]] + '.webp" alt="" loading="lazy" decoding="async"></span></a>';
      }).join("") + "</div></section>";
  }
  function paintDoms() {
    var box = document.getElementById("srxDoms"); if (!box || typeof prSummary !== "function") return;
    prSummary().then(function (S) {
      var by = {}, tot = 0, done = 0;
      PDF_FILES.forEach(function (f) { by[f[0]] = { n: f[2], done: 0, start: 0 }; tot += f[2]; });
      Object.keys(S).forEach(function (k) {
        var id = k.split("/")[0], n = +k.split("/")[1], d = by[id], x = S[k]; if (!d || !(n >= 1 && n <= d.n)) return;
        if (x.st === "done" || x.st === "arch") d.done++; else if (x.data || x.st) d.start++;
      });
      PDF_FILES.forEach(function (f) {
        var d = by[f[0]], el = box.querySelector('[data-dom="' + f[0] + '"]'); if (!el) return; done += d.done;
        var p = pct(d.done, d.n), ps = pct(d.done + d.start, d.n);
        el.querySelector("[data-dst]").textContent = d.done === d.n ? "مكتمل" : d.done ? "مكتمل " + AR(d.done) + (d.start ? " · قيد التعبئة " + AR(d.start) : "") : d.start ? "بدأ العمل · " + cnt(d.start, PAGES) + " قيد التعبئة" : "لم تبدأ التعبئة";
        el.classList.toggle("on", !!(d.done || d.start)); el.classList.toggle("ok", d.done === d.n);
        var bar = el.querySelector(".srx-dom-bar"); bar.style.setProperty("--d", p + "%"); bar.style.setProperty("--s", ps + "%"); bar.setAttribute("aria-valuenow", p);
        bar.setAttribute("aria-valuetext", "مكتمل " + AR(p) + "٪" + (d.start ? "، وبدأ العمل في " + cnt(d.start, PAGES) : ""));
        el.querySelector("[data-dpct]").textContent = AR(p) + "٪";
      });
      var P = pct(done, tot), set = function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
      set("srxStDone", AR(done)); set("srxStLeft", AR(tot - done)); set("srxStPct", AR(P) + "٪");
      var r = document.getElementById("srxStRing"); if (r) { r.style.setProperty("--p", P); r.setAttribute("aria-label", "نسبة الإنجاز الكلية " + AR(P) + "٪"); }
    }).catch(function () {});
    var q = document.getElementById("srpQ");
    if (q && !q._srx) { q._srx = 1; var qt = 0; q.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { prSearch(q.value.trim()); }, 200); }); }
  }
  function hubPreviewHTML() {
    var R = registry(), tools = R.filter(function (x) { return x.kind !== "record"; }).length;
    return '<section class="srx-sec" id="srxHubPrev" data-srx-free aria-labelledby="srxHubT"><div class="srx-sech"><div><h2 id="srxHubT">مركز الخدمات المدرسية</h2><p>' + cnt(tools, SVC) + " و" + cnt(inCat("records").filter(function (x) { return x.kind === "record"; }).length, RECS) + "، مصنفة حسب طبيعة العمل</p></div>" +
      '<a class="srx-link" href="#hub">عرض الكل</a></div><div class="srx-cgrid">' + CATS.map(function (c) {
        return '<a class="srx-cat" href="#hub-' + c.k + '">' + schoolIcon(S3D_CAT[c.k], "svc", null, icon(c.ic)) + '<span class="srx-tx"><b>' + c.t + "</b><small>" + catCount(c.k) + "</small></span></a>";
      }).join("") + "</div></section>";
  }
  function homeShell() {
    if (!isHome()) return;
    var wrap = document.querySelector("main#view > .wrap"); if (!wrap || document.getElementById("srxHero")) return;
    if (registry().length < 60) return;   /* the app is still starting */
    var html = heroHTML() + statsHTML() + domsHTML() + quickHTML() + hubPreviewHTML() +
      '<section class="srx-sec" data-srx-free aria-labelledby="srxMineT"><div class="srx-sech"><h2 id="srxMineT">المفضلة وآخر استخدام</h2></div><div id="srxMine">' + mineLists(false) + "</div></section>" +
      '<h2 class="srx-divh" id="srxBoardT">لوحة المدرسة</h2>';
    var intro = wrap.querySelector(":scope > .intro");
    if (intro) intro.insertAdjacentHTML("afterend", html); else wrap.insertAdjacentHTML("afterbegin", html);
    foldRecords(wrap); watchHeroSearch(); paintDoms();
  }
  /* the full list of records by standard (the app's own finder and progress cards) folds into one section on the home page */
  function foldRecords(wrap) {
    var finder = wrap.querySelector(":scope > section.finder"); if (!finder || finder.closest(".srx-recs")) return;
    var groups = wrap.querySelectorAll(":scope > section.stdgrp"), n = registry().filter(function (x) { return x.kind === "record"; }).length;
    var d = document.createElement("details"); d.className = "srx-recs"; d.open = opt("recs", "0") === "1";
    d.innerHTML = '<summary><span class="srx-ic t3">' + icon("folder") + '</span><span class="srx-tx"><b>السجلات حسب المعايير</b><small>' + cnt(n, RECS) + " مع نسبة إنجاز كل سجل، والبحث فيها</small></span>" + UI.down + "</summary>";
    finder.parentNode.insertBefore(d, finder); d.appendChild(finder);
    [].forEach.call(groups, function (g) { d.appendChild(g); });
    d.addEventListener("toggle", function () { setOpt("recs", d.open ? "1" : "0"); });
  }
  var heroIO = null;
  function watchHeroSearch() {
    var hs = document.querySelector(".srx-hero-search"), H = document.documentElement; if (!hs || !window.IntersectionObserver) { H.classList.remove("srx-herosearch"); return; }
    if (heroIO) heroIO.disconnect();
    heroIO = new IntersectionObserver(function (es) { H.classList.toggle("srx-herosearch", es[0].isIntersecting); });
    heroIO.observe(hs);
  }
  function repaintHome() { ["srxHero", "srxStats", "srxDoms", "srxQuick", "srxHubPrev", "srxBoardT"].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); }); var m = document.getElementById("srxMine"); if (m) m.closest("section").remove(); homeShell(); }


  /* ---- 16h0) Service cards: semantic colours, service icons, short descriptions, sub-categories ----
     One source for every view (cards, list, compact, search). META adds presentation only; ids and links are the app's own. */
  var SI = {
    megaphone: SVG('<path d="m3 11 15-5v12L3 13z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'),
    filePen: SVG('<path d="M12.5 21H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l4 4v4"/><path d="M14 3v4h4"/><path d="M19.4 13.6a1.4 1.4 0 0 1 2 2L16 21l-3 .5.5-3z"/>'),
    inbox: SVG('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z"/>'),
    bookOpen: SVG('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
    shieldCheck: SVG('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>'),
    flask: SVG('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>'),
    library: SVG('<path d="M4 4v16M8 7v13M12 7v13M16 6l4 14"/>'),
    wrench: SVG('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),
    wallet: SVG('<path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3"/>'),
    award: SVG('<circle cx="12" cy="8.5" r="5.5"/><path d="M15.2 13.2 16.5 21 12 18.5 7.5 21l1.3-7.8"/>'),
    chat: SVG('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'),
    sun: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'),
    clipCheck: SVG('<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'),
    history: SVG('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>'),
    userPlus: SVG('<circle cx="10" cy="8" r="4"/><path d="M2.5 21a7.5 7.5 0 0 1 12.6-5.5M19 15v6M22 18h-6"/>'),
    bus: SVG('<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3M8 14.5h.01M16 14.5h.01"/>'),
    archive: SVG('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>'),
    news: SVG('<path d="M4 20h15a2 2 0 0 0 2-2V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v13a2 2 0 0 1-4 0V9h4"/><path d="M11 8h6M11 12h6M11 16h4"/>'),
    monCheck: SVG('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 10l2 2 4-4"/>'),
    listCheck: SVG('<path d="m3 6 2 2 3-3M3 13l2 2 3-3M12 6.5h9M12 13.5h9M4 19.5h17"/>'),
    fileAlert: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M12 11v4M12 18h.01"/>'),
    arrow: SVG('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    vGrid: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
    vList: SVG('<rect x="3.5" y="4.5" width="17" height="6" rx="2"/><rect x="3.5" y="13.5" width="17" height="6" rx="2"/>'),
    vCompact: SVG('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    reset: SVG('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    user: SVG('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    users: SVG('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
    userCheck: SVG('<circle cx="9" cy="8" r="4"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0M16 11l2 2 4-4"/>'),
    userSwap: SVG('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 11-4.7M16 14h6M19 11l3 3-3 3"/>'),
    calendar: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    calCheck: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>'),
    calGrid: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>'),
    bell: SVG('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    barChart: SVG('<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>'),
    trend: SVG('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    target: SVG('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>'),
    pencil: SVG('<path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>'),
    clipList: SVG('<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2"/><path d="M9 11h6M9 15h6M9 19h3"/>'),
    trophy: SVG('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 21h7M9.5 17h5"/>'),
    star: SVG('<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
    heart: SVG('<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>'),
    pulse: SVG('<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/><path d="M7.5 12h2l1-2 2 4 1-2h3"/>'),
    steth: SVG('<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 12v3a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>'),
    compass: SVG('<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
    present: SVG('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>'),
    mic: SVG('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3"/>'),
    tv: SVG('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    dice: SVG('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01"/>'),
    seat: SVG('<path d="M7 4v8h10V4"/><path d="M5 12h14v3H5zM7 15v5M17 15v5"/>'),
    bulb: SVG('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
    gift: SVG('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/>'),
    logout: SVG('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>'),
    alert: SVG('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>'),
    mail: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    map: SVG('<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
    heat: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>'),
    eye: SVG('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    layers: SVG('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
    network: SVG('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M11 7.3 6.2 16.8M13 7.3l4.8 9.5M7.5 19h9"/>'),
    sparkles: SVG('<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
    lifebuoy: SVG('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="m6 6 3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18"/>'),
    shieldAlert: SVG('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="M12 8.5v4M12 15.5h.01"/>'),
    msgSquare: SVG('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
    smile: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'),
    utensils: SVG('<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2.5-3 6h3v12"/>'),
    firstaid: SVG('<rect x="3.5" y="6.5" width="17" height="13" rx="2"/><path d="M9 6.5V4h6v2.5M12 10v6M9 13h6"/>'),
    syringe: SVG('<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>'),
    idCard: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16.5a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>'),
    image: SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5-9 8.5"/>'),
    folderStar: SVG('<path d="M3.5 7V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9A1.5 1.5 0 0 0 19 7.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z"/><path d="m12 10.5.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>'),
    crown: SVG('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'),
    help: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 16.5h.01"/>'),
    hourglass: SVG('<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>'),
    download: SVG('<path d="M12 3v12M7 10l5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'),
    zap: SVG('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    building: SVG('<path d="M3 21h18M5 21V8l7-4 7 4v13M9.5 21v-5h5v5M9 11h.01M15 11h.01"/>'),
    merge: SVG('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8 7c5 0 5 5 8 5"/>'),
    tree: SVG('<circle cx="12" cy="9" r="6"/><path d="M12 21v-7M12 16l-3-3M12 14l3-3"/>'),
    fileCheck: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>'),
    fileChart: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-2"/>'),
    fileText: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    book: SVG('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v16H6.5A1.5 1.5 0 0 0 5 20.5z"/><path d="M5 20.5A1.5 1.5 0 0 0 6.5 22H19M9 7h6"/>'),
    checkSq: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="m8 12 3 3 5-6"/>'),
    rocket: SVG('<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-5 5-9 12-9 0 7-4 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>'),
    activity: SVG('<path d="M3 12h4l3-8 4 16 3-8h4"/>'),
    gauge: SVG('<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>'),
    party: SVG('<path d="M4 20 9 6l9 9z"/><path d="M14 4l1 2M18 3l-1 3M20 8l-2 1"/>'),
    key: SVG('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>'),
    monitor: SVG('<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'),
    sync: SVG('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>'),
    wand: SVG('<path d="m3 21 12-12M15 3v3M19.5 4.5l-2 2M21 9h-3M13.5 6.5l4 4"/>'),
    flag: SVG('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    grid4: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>')
  };
  /* semantic colour per section (fallback) — em: management/communication · gold: official papers · blue: analysis/budget ·
     purple: achievement/documentation · orange: safety/maintenance · teal: technical/organisation */
  var CAT_SEM = { lead: "em", records: "gold", teachers: "teal", students: "em", sched: "teal", committees: "em", plan: "blue", reports: "blue", achieve: "purple", support: "teal" };
  /* id: [sub-category, colour, icon, short description] — descriptions say only what the tool really does */
  var META = {
    tasks: ["المتابعة والإشراف", "em", "clipList", "تكليف المنسوبين بمهام لها موعد ومتابعة إنجازها."],
    /* شؤون المعلمين */
    teacher: ["التحضير والتخطيط", "gold", "book", "الخطة الأسبوعية ومتابعة الطلاب والتواصل مع أولياء الأمور."],
    myday: ["التحضير والتخطيط", "em", "calendar", "حصص يومك ودروسها وواجباتها وجدولك الأسبوعي."],
    weekprep: ["التحضير والتخطيط", "em", "pencil", "تحضير حصص الأسبوع من الجدول وتوزيع المنهج."],
    mprep: ["التحضير والتخطيط", "teal", "fileText", "إعداد الدرس بحقول منصة مدرستي وترتيبها مع النسخ."],
    curric: ["التحضير والتخطيط", "teal", "layers", "توزيع دروس المادة على أسابيع الفصل الدراسي."],
    lomap: ["التحضير والتخطيط", "blue", "map", "نواتج كل درس ومستواها وأداة قياسها."],
    cmap: ["التحضير والتخطيط", "teal", "network", "رسم خرائط المفاهيم من الأفكار وتنزيلها."],
    strategies: ["التحضير والتخطيط", "em", "bulb", "عشرون استراتيجية تدريس بخطوات تطبيقها."],
    grades: ["الاختبارات والتقويم", "blue", "barChart", "رصد الدرجات بأعمدة مرنة وحساب المجموع تلقائيًا."],
    testbank: ["الاختبارات والتقويم", "gold", "archive", "اختباراتك وبنوك الأسئلة مصنفة حسب المادة."],
    testgen: ["الاختبارات والتقويم", "gold", "fileCheck", "أسئلة بأربعة أنواع ونموذجان وإجابة نموذجية."],
    diag: ["الاختبارات والتقويم", "blue", "target", "قياس المهارات السابقة مع خطط علاجية وإثرائية."],
    autocorr: ["الاختبارات والتقويم", "teal", "checkSq", "تصحيح الإجابات بمفتاح وترحيل الدرجات."],
    itemanalysis: ["الاختبارات والتقويم", "blue", "fileChart", "صعوبة كل سؤال والمهارات الضعيفة ومستويات الطلاب."],
    exit: ["الاختبارات والتقويم", "em", "logout", "ثلاثة أسئلة نهاية الحصة ورصد إتقان كل طالب."],
    qcal: ["الاختبارات والتقويم", "teal", "calCheck", "تنسيق مواعيد الاختبارات القصيرة بين المعلمين."],
    clsatt: ["أدوات الفصل", "em", "userCheck", "تسجيل حضور الحصة وملاحظات الطلاب من الجوال."],
    seats: ["أدوات الفصل", "teal", "seat", "ترتيب مقاعد الفصل وتسجيل الحضور والمشاركة منها."],
    picker: ["أدوات الفصل", "teal", "dice", "اختيار عادل لطالب يجيب وتسجيل مشاركته."],
    classroom: ["أدوات الفصل", "teal", "hourglass", "عجلة الاختيار وتقسيم المجموعات والمؤقت."],
    absmap: ["أدوات الفصل", "blue", "heat", "الأيام والحصص التي يكثر فيها غياب طلابك."],
    lstyles: ["أدوات الفصل", "purple", "eye", "استبانة أنماط التعلم وتقرير للفصل."],
    clsfollow: ["المتابعة والتطوير المهني", "em", "clipCheck", "متابعة حضور الحصص وملاحظات المعلمين المحالة."],
    staffatt: ["المتابعة والتطوير المهني", "orange", "users", "تأخر الموظفين وغيابهم وإجازاتهم يوميًا."],
    svisit: ["المتابعة والتطوير المهني", "purple", "clipList", "بطاقة الزيارة الصفية والتوصيات لكل معلم."],
    peer: ["المتابعة والتطوير المهني", "em", "userSwap", "سجل تبادل الزيارات بين المعلمين."],
    pdplan: ["المتابعة والتطوير المهني", "blue", "trend", "الاحتياجات التدريبية والبرامج وساعات التدريب."],
    workshops: ["المتابعة والتطوير المهني", "purple", "present", "تقرير لكل ورشة عمل بصورها وملفاتها."],
    /* شؤون الطلاب */
    students: ["الطلاب والحضور", "em", "users", "استيراد الطلاب من نور وتنظيمهم في الفصول."],
    attendance: ["الطلاب والحضور", "em", "calCheck", "تسجيل الغياب والتأخر اليومي وإشعار ولي الأمر."],
    permits: ["الطلاب والحضور", "teal", "logout", "استئذان الطلاب ودخول الزوار وسجلهما الشهري."],
    pledges: ["الطلاب والحضور", "gold", "fileText", "نماذج الإشعار والتعهد عند بلوغ حدود الغياب."],
    hwfollow: ["الطلاب والحضور", "blue", "checkSq", "متابعة الواجبات والغياب والمشاركة لكل طالب."],
    psheet: ["الطلاب والحضور", "gold", "book", "سجل الأعمال والغياب بتصميم السجل الورقي."],
    pfollow: ["الطلاب والحضور", "gold", "clipList", "كشوف المشاركة والواجبات والغياب لكل فترة."],
    stu360: ["الطلاب والحضور", "purple", "idCard", "كل ما يخص الطالب في صفحة واحدة."],
    cards: ["الطلاب والحضور", "teal", "idCard", "بطاقات برمز لكل طالب وماسح للمتأخرين."],
    behavior: ["السلوك والانضباط", "orange", "shieldAlert", "تسجيل المخالفة ودرجتها والإجراء وطباعة المحضر."],
    points: ["السلوك والانضباط", "em", "star", "نقاط السلوك الإيجابي ونجم الأسبوع."],
    discaward: ["السلوك والانضباط", "purple", "trophy", "ترتيب شهري للفصول الأكثر انضباطًا."],
    stuprog: ["السلوك والانضباط", "blue", "trend", "بطاقة شهرية بتقدم الطالب لولي أمره."],
    parrep: ["التواصل مع أولياء الأمور", "em", "mail", "تقرير شهري أو أسبوعي لكل طالب يُرسل لولي أمره."],
    pmeet: ["التواصل مع أولياء الأمور", "gold", "calendar", "استدعاء ولي الأمر ومحضر اللقاء والتعهد."],
    supcards: ["التواصل مع أولياء الأمور", "em", "heart", "بطاقات دعم إيجابي تُرسل لولي الأمر."],
    risk: ["التوجيه والإرشاد", "orange", "alert", "رصد الطلاب المتعثرين مبكرًا وتدخل سريع."],
    cmorning: ["التوجيه والإرشاد", "em", "sun", "الإحالات واللقاءات والمتابعات في صفحة واحدة."],
    referrals: ["التوجيه والإرشاد", "em", "inbox", "الطلاب المحالون ومراحل متابعتهم."],
    talk: ["التوجيه والإرشاد", "teal", "msgSquare", "طلب الطالب لقاء الموجه بسرية."],
    casestudy: ["التوجيه والإرشاد", "gold", "fileText", "نموذج دراسة حالة يُنزّل ولا يُحفظ حفاظًا على السرية."],
    counsel: ["التوجيه والإرشاد", "gold", "compass", "برامج الموجه وجلساته ولقاءاته مع إحصاء شهري."],
    tracks: ["التوجيه والإرشاد", "blue", "map", "استبانة الميول لاختيار المسار وتقرير لكل طالب."],
    orient: ["التوجيه والإرشاد", "em", "gift", "برنامج أسبوع تهيئة المستجدين ودليل ولي الأمر."],
    gclass: ["التوجيه والإرشاد", "teal", "present", "عروض جاهزة لحصص التوجيه الجماعي."],
    climate: ["التوجيه والإرشاد", "blue", "smile", "مقياس جو الفصل بإجابات دون أسماء."],
    impmap: ["التوجيه والإرشاد", "purple", "trend", "أثر تدخل الموجه قبل المتابعة وبعدها."],
    remedial: ["الدعم العلاجي والإثرائي", "orange", "lifebuoy", "خطة علاجية لكل طالب متعثر مع المتابعة."],
    enrich: ["الدعم العلاجي والإثرائي", "purple", "sparkles", "خطة إثرائية لكل طالب متميز."],
    activity: ["النشاط الطلابي", "purple", "flag", "توثيق البرامج والأنشطة الطلابية وتقاريرها."],
    clubs: ["النشاط الطلابي", "em", "users", "الأندية وأعضاؤها ولقاءاتها ونسبة المشاركة."],
    volunteer: ["النشاط الطلابي", "em", "heart", "الفرص التطوعية وساعات كل طالب وشهادته."],
    contests: ["النشاط الطلابي", "purple", "trophy", "مشاركات الطلاب في المسابقات ونتائجها."],
    trips: ["النشاط الطلابي", "teal", "bus", "خطة الرحلة وطلابها وموافقات أولياء الأمور."],
    canteen: ["الصحة المدرسية", "orange", "utensils", "جولات المقصف والمرافق ونسبة الالتزام."],
    firstaid: ["الصحة المدرسية", "orange", "firstaid", "محتويات صناديق الإسعاف وتواريخ انتهائها."],
    hcamp: ["الصحة المدرسية", "teal", "syringe", "حملات الفحص والتطعيم بأعداد دون أسماء."],
    hmsg: ["الصحة المدرسية", "em", "chat", "رسائل توعية صحية جاهزة لأولياء الأمور."],
    clinic: ["الصحة المدرسية", "blue", "steth", "إحصاء زيارات العيادة دون أسماء."],
    /* الجداول والانتظار */
    timetable: ["", "teal", "calGrid", "إسناد المواد للمعلمين وتوليد الجدول الأسبوعي."],
    cover: ["", "em", "userSwap", "توزيع حصص الانتظار بالعدل عند غياب المعلم."],
    duty: ["", "em", "userCheck", "توزيع المناوبة والإشراف على الموظفين بالعدل."],
    periods: ["", "teal", "bell", "حساب توقيت الحصص للدوام المعتاد والشتوي ورمضان."],
    calendar: ["", "blue", "calCheck", "مواعيد العام الدراسي ومهام كل شهر."],
    occasions: ["", "purple", "party", "المناسبات الوطنية والعالمية وأفكار أنشطتها."],
    /* اللجان والفرق */
    committees: ["", "em", "users", "أعضاء اللجان والفرق لقرارات التشكيل والسجلات."],
    minutes: ["", "gold", "clipList", "محاضر الاجتماعات ومتابعة تنفيذ التوصيات."],
    examwork: ["", "gold", "fileCheck", "جدول الاختبارات والملاحظون ولجنة الكنترول."],
    exams: ["", "teal", "seat", "توزيع الطلاب على اللجان وأرقام الجلوس."],
    cagenda: ["", "em", "listCheck", "جدول أعمال لجنة التوجيه من الحالات المفتوحة."],
    /* التخطيط والجودة */
    plan: ["", "blue", "target", "متابعة أهداف الخطة التشغيلية ونسبة تنفيذها."],
    guide: ["", "gold", "book", "شرح مختصر لكل معيار وسجلاته."],
    survey: ["", "blue", "checkSq", "استبانات رضا جاهزة وتقرير بنتائجها."],
    ideas: ["", "em", "bulb", "مبادرات المنسوبين لتطوير المدرسة والتصويت عليها."],
    aplan: ["", "purple", "rocket", "برامج النشاط الطلابي لكل شهر ونسبة تنفيذها."],
    cplan: ["", "em", "compass", "برامج التوجيه لكل شهر ونسبة تنفيذها."],
    hplan: ["", "teal", "pulse", "برامج التوعية الصحية لكل شهر."],
    /* التقارير والإحصاءات */
    reports: ["", "blue", "fileChart", "تحليل تقارير التقويم ونافس والقدرات وخطة التحسين."],
    wsum: ["", "blue", "calendar", "ملخص أسبوع المدرسة في صفحة واحدة."],
    kpi: ["", "blue", "trend", "مؤشرات كل فصل دراسي ومقارنتها بالأعوام."],
    present: ["", "teal", "present", "عرض الإنجاز والمؤشرات بشاشة كاملة."],
    monthly: ["", "blue", "barChart", "تقرير شهري يُجمع تلقائيًا من كل الأدوات."],
    areport: ["", "purple", "activity", "تقرير النشاط الفصلي من البرامج والأندية والمسابقات."],
    impact: ["", "blue", "gauge", "قياس أثر البرامج باستبانة قبلها وبعدها."],
    crep: ["", "em", "compass", "تقرير الموجه الفصلي جاهزًا للإدارة والمشرف."],
    hreport: ["", "teal", "steth", "تقرير الموجه الصحي من العيادة والتوعية والحملات."],
    /* الإنجاز والشواهد */
    portfolio: ["", "purple", "folderStar", "شواهدك حسب عناصر تقييم الأداء مع غلاف وفهرس."],
    evidence: ["", "purple", "image", "صور الشواهد مرتبة تحت كل معيار."],
    improve: ["", "em", "sparkles", "اكتشاف الطلاب المتحسنين وتهنئتهم بشهادة."],
    honorboard: ["", "gold", "crown", "لوحة شرف شهرية بأسماء المتميزين."],
    stucert: ["", "purple", "award", "شهادات تفوق ملونة للطلاب تُطبع دفعة واحدة."],
    tachieve: ["", "blue", "fileChart", "تقرير إنجاز المعلم من عمله في الموقع."],
    tree: ["", "em", "tree", "صورة لإنجاز سجلات مدرستك جاهزة للمشاركة."],
    /* الأدوات المساندة */
    "school-info": ["البيانات والإعداد", "em", "building", "اسم المدرسة وبياناتها لترويسة كل الصفحات."],
    setup: ["البيانات والإعداد", "em", "wand", "إدخال بيانات المدرسة والمنسوبين في ثلاث خطوات."],
    backup: ["البيانات والإعداد", "teal", "download", "تنزيل بياناتك في ملف واسترجاعها على أي جهاز."],
    esign: ["البيانات والإعداد", "gold", "filePen", "توقيع المدير يظهر تلقائيًا في القرارات والخطابات والمحاضر."],
    merge: ["البيانات والإعداد", "teal", "merge", "جمع عمل أكثر من جهاز في ملف واحد."],
    lic: ["البيانات والإعداد", "gold", "key", "الفترة التجريبية وتفعيل اشتراك المدرسة."],
    install: ["البيانات والإعداد", "teal", "monitor", "تثبيت البرنامج ليعمل دون إنترنت."],
    update: ["البيانات والإعداد", "teal", "sync", "التحقق من إصدار أحدث للبرنامج."],
    tools: ["البيانات والإعداد", "em", "grid4", "الأدوات مرتبة بحسب دورك في المدرسة."],
    help: ["المساعدة", "blue", "help", "خطوات البداية وإجابات الأسئلة الشائعة."],
    news: ["المساعدة", "purple", "sparkles", "آخر التحديثات وتقييم الموقع."],
    screen: ["أنشطة وتحفيز", "teal", "tv", "شاشة الممر: الساعة والحصة والإعلانات."],
    quiz: ["أنشطة وتحفيز", "purple", "zap", "مسابقة على الشاشة بمؤقت ونقاط للفرق."],
    countdown: ["أنشطة وتحفيز", "teal", "hourglass", "عدّاد الأيام المتبقية للاختبارات والإجازات."],
    compete: ["أنشطة وتحفيز", "purple", "trophy", "نقاط شهرية للفصول ولوحة ترتيب."],
    radio: ["أنشطة وتحفيز", "em", "mic", "فقرات الإذاعة المدرسية جاهزة للطباعة."],
    greet: ["أنشطة وتحفيز", "em", "gift", "تهاني جاهزة للمنسوبين في المناسبات."],
    letters: ["القرارات والمعاملات", "gold", "filePen", "إنشاء القرارات والخطابات الرسمية بالترويسة."],
    corresp: ["القرارات والمعاملات", "gold", "inbox", "قيد المعاملات الواردة والصادرة برقم متسلسل."],
    account: ["القرارات والمعاملات", "gold", "fileAlert", "مساءلة الغياب أو التأخر مع إفادة الموظف."],
    board: ["التواصل والإعلانات", "em", "megaphone", "إدارة الإعلانات والتعاميم الداخلية للموظفين."],
    messages: ["التواصل والإعلانات", "em", "chat", "رسائل جاهزة لأولياء الأمور وسجل للتواصل."],
    newsletter: ["التواصل والإعلانات", "em", "news", "نشرة أسبوعية مصورة لأولياء الأمور."],
    morning: ["المتابعة والإشراف", "em", "sun", "تنبيهات اليوم والغياب والانتظار والمناوبة."],
    visitfile: ["المتابعة والإشراف", "purple", "clipCheck", "ملف مرتب لزيارة المشرف أو فريق التقويم."],
    mfollow: ["المتابعة والإشراف", "blue", "monCheck", "متابعة أسبوعية لتفعيل منصة مدرستي لكل معلم."],
    noorf: ["المتابعة والإشراف", "blue", "listCheck", "متابعة رصد الدرجات في نور لكل معلم."],
    transfer: ["شؤون التشغيل", "em", "userPlus", "متابعة القبول والنقل واستكمال المستندات."],
    tbooks: ["شؤون التشغيل", "em", "bookOpen", "متابعة تسليم الكتب الدراسية وإرجاعها."],
    bus: ["شؤون التشغيل", "teal", "bus", "طلاب كل حافلة وغيابها اليومي."],
    lab: ["المرافق والموارد", "teal", "flask", "إدارة التجارب والتجهيزات وطلبات المختبر."],
    lrc: ["المرافق والموارد", "teal", "library", "تنظيم الحجوزات والإعارة والفهرسة."],
    budget: ["المرافق والموارد", "blue", "wallet", "تنظيم المخصصات والمصروفات ومستنداتها."],
    safety: ["السلامة والصيانة", "orange", "shieldCheck", "متابعة وسائل السلامة وتجارب الإخلاء."],
    assets: ["السلامة والصيانة", "orange", "wrench", "متابعة العهد وطلبات الصيانة حتى الإنجاز."],
    certs: ["التوثيق والأرشفة", "purple", "award", "إعداد شهادات التقدير وطباعتها دفعة واحدة."],
    chglog: ["التوثيق والأرشفة", "purple", "history", "توثيق التعديلات والتراجع عن الحذف."],
    yearend: ["التوثيق والأرشفة", "purple", "archive", "نسخة العام وترفيع الطلاب وبدء عام جديد."]
  };
  var SUBS = {
    lead: ["القرارات والمعاملات", "التواصل والإعلانات", "المتابعة والإشراف", "شؤون التشغيل", "المرافق والموارد", "السلامة والصيانة", "التوثيق والأرشفة"],
    teachers: ["التحضير والتخطيط", "الاختبارات والتقويم", "أدوات الفصل", "المتابعة والتطوير المهني"],
    students: ["الطلاب والحضور", "السلوك والانضباط", "التواصل مع أولياء الأمور", "التوجيه والإرشاد", "الدعم العلاجي والإثرائي", "النشاط الطلابي", "الصحة المدرسية"],
    support: ["البيانات والإعداد", "المساعدة", "أنشطة وتحفيز"]
  };
  function metaOf(x) { return META[x.id] || null; }
  function semOf(x) { var m = metaOf(x); return (m && m[1]) || CAT_SEM[x.cat] || "em"; }
  function svcIcon(x) { var m = metaOf(x); return (m && m[2] && (SI[m[2]] || icon(m[2]))) || icon(x.ic); }
  var PAGES = ["صفحة واحدة", "صفحتان", "صفحات", "صفحة"];
  function shortOf(x) {
    var m = metaOf(x); if (m && m[3]) return m[3];
    if (x.kind === "record") {   /* the record's own page list, cut to its first entry */
      var first = String(x.d || "").split(/[،,.]/)[0].trim();
      return (x.np ? cnt(x.np, PAGES) + " بترويسة المدرسة" : "بترويسة المدرسة") + (first && first.length < 46 ? "، منها: " + first + "." : ".");
    }
    return SHORT[x.h] || x.d;
  }
  function subOf(x) { var m = metaOf(x); if (m && m[0]) return m[0]; if (x.cat === "records") return x.kind === "record" ? (x.std || "") : "ملفات وأدوات السجلات"; return ""; }
  function subsOf(k) {
    if (SUBS[k]) return SUBS[k];
    var out = []; inCat(k).forEach(function (x) { var s = subOf(x); if (s && out.indexOf(s) < 0) out.push(s); });
    return out.length > 1 ? out : [];
  }

  /* ---- 16h) Hub pages: #hub (all sections), #hub-<section>, #hub-mine (favourites + recent) ---- */
  function crumbs(list) {
    return '<nav class="srx-bc" aria-label="مسار التنقل"><a href="#">الرئيسية</a>' + list.map(function (c, i) {
      return '<span class="sep" aria-hidden="true">›</span>' + (i === list.length - 1 ? '<span aria-current="page">' + esc(c[0]) + "</span>" : '<a href="' + esc(c[1]) + '">' + esc(c[0]) + "</a>");
    }).join("") + "</nav>";
  }
  function svcCard(x) {
    return '<article class="srx-sc s-' + semOf(x) + '"><a class="srx-sc-a" ' + linkAttrs(x) + '>' +
      '<span class="srx-sc-ic ic3">' + schoolIcon(x, "svc") + '</span><span class="srx-sc-tx"><b>' + esc(x.t) + '</b><small>' + esc(shortOf(x)) + '</small></span>' +
      '<span class="srx-sc-go"><span class="t">فتح الخدمة</span>' + SI.arrow + '</span></a>' + favStar(x) + '</article>';
  }
  function svcGrid(items) { return '<div class="srx-cgrid">' + items.map(svcCard).join("") + "</div>"; }
  function filterBox(ph) { return '<div class="srx-tools"><div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srxHubQ" placeholder="' + ph + '" autocomplete="off" aria-label="' + ph + '"></div><span class="srx-count" id="srxHubN" role="status"></span></div>'; }
  function ordered(items) { return items.slice().sort(function (a, b) { return (forRole(b) ? 1 : 0) - (forRole(a) ? 1 : 0); }); }
  function hubBody(k, q) {
    if (k === "") {
      if (q) {
        var r = search(q);
        return r.length ? CATS.map(function (c) { var g = r.filter(function (x) { return x.cat === c.k; }); return g.length ? '<section class="srx-grp"><h2>' + c.t + " <small>" + cnt(g.length, SVC) + "</small></h2>" + svcGrid(g) + "</section>" : ""; }).join("")
          : '<p class="srx-noresult">لا توجد خدمة بهذا الاسم. <button type="button" class="srx-link" data-srxfind="' + esc(q) + '">ابحث عن «' + esc(q) + "» داخل كل الصفحات</button></p>";
      }
      return '<div class="srx-hcats">' + CATS.map(function (c) {
        var items = ordered(inCat(c.k));
        return '<div class="srx-hcat"><a href="#hub-' + c.k + '">' + schoolIcon(S3D_CAT[c.k], "lg", null, icon(c.ic)) + "<span><b>" + c.t + "</b><small>" + catCount(c.k) + " · " + c.d + "</small></span></a>" +
          "<ul>" + items.slice(0, 4).map(function (x) { return "<li><a " + linkAttrs(x) + ">" + esc(x.t) + "</a></li>"; }).join("") + "</ul>" +
          '<a class="srx-btn sm more" href="#hub-' + c.k + '">عرض جميع خدمات القسم (' + AR(items.length) + ")</a></div>";
      }).join("") + "</div>";
    }
    var items = ordered(inCat(k));
    if (q) { var ws = words(q); items = items.filter(function (x) { return scoreOf(x, ws) > 0; }); }
    if (!items.length) return '<p class="srx-noresult">لا توجد نتائج في هذا القسم. <button type="button" class="srx-link" data-srxfind="' + esc(q) + '">ابحث عن «' + esc(q) + "» في كل الصفحات</button></p>";
    if (k === "records") {
      var groups = [], seen = {};
      items.forEach(function (x) { var g = x.kind === "record" ? x.std : "ملفات وأدوات السجلات"; if (!seen[g]) { seen[g] = []; groups.push(g); } seen[g].push(x); });
      return groups.map(function (g) { return '<section class="srx-grp"><h2>' + esc(g) + " <small>" + cnt(seen[g].length, seen[g][0].kind === "record" ? RECS : SVC) + "</small></h2>" + svcGrid(seen[g]) + "</section>"; }).join("");
    }
    return svcGrid(items);
  }

  /* ---- 16h1) Section pages: header with art, filters (all · my role · favourites · recent), sub-categories, sort, three views ---- */
  var HS = { k: null, f: "all", sub: "", q: "" };
  function pref(k, d, ok) { try { var v = localStorage.getItem("sr-x-" + k); return ok.indexOf(v) >= 0 ? v : d; } catch (e) { return d; } }
  function setPref(k, v) { try { localStorage.setItem("sr-x-" + k, v); } catch (e) {} }
  function hubView() { return pref("hubview", "grid", ["grid", "list", "compact"]); }
  function hubSort() { return pref("hubsort", "def", ["def", "name", "recent", "fav"]); }
  function recentHashes() { return jget(REC_KEY).map(function (x) { return x.h; }); }
  function secArt(c) {
    var ic = '<image href="' + S3D_DIR + (S3D_CAT[c.k] || "services") + '.webp" x="200" y="26" width="88" height="88" preserveAspectRatio="xMidYMid meet"/>';
    return '<svg class="srx-sh-art" viewBox="0 0 340 140" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><pattern id="srxStar8" width="34" height="34" patternUnits="userSpaceOnUse"><g fill="none" stroke="currentColor" stroke-width=".8">' +
      '<rect x="10" y="10" width="14" height="14"/><rect x="10" y="10" width="14" height="14" transform="rotate(45 17 17)"/></g></pattern>' +
      '<linearGradient id="srxFade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="srxMask"><rect width="340" height="140" fill="url(#srxFade)"/></mask></defs>' +
      '<rect width="340" height="140" fill="url(#srxStar8)" mask="url(#srxMask)" opacity=".28"/>' +
      '<circle cx="244" cy="70" r="58" class="ring"/><circle cx="244" cy="70" r="46" class="disc"/>' + ic + "</svg>";
  }
  function secHead(k, c) {
    var n = inCat(k).length, subs = subsOf(k);
    return '<header class="srx-sh s-' + (CAT_SEM[k] || "em") + '"><span class="srx-sh-ic ic3">' + schoolIcon(S3D_CAT[k], "lg", null, icon(c.ic)) + '</span><div class="srx-sh-tx"><h1>' + c.t + "</h1><p>" + c.d + "</p>" +
      '<div class="srx-sh-n"><span>' + catCount(k) + "</span>" + (subs.length ? "<span>" + AR(subs.length) + " تصنيفات فرعية</span>" : "") + "</div></div>" + secArt(c) + "</header>";
  }
  function chip(f, label, n, ic) {
    return '<button type="button" class="srx-chip2" data-hf="' + f + '" aria-pressed="' + (HS.f === f) + '">' + (ic || "") + "<span>" + label + "</span>" + (n == null ? "" : '<span class="n">' + AR(n) + "</span>") + "</button>";
  }
  function hubBar(k) {
    var all = inCat(k), rh = recentHashes(), hasRole = role() && role() !== "all";
    var nRole = hasRole ? all.filter(forRole).length : null, nFav = all.filter(function (x) { return isFav(x.h); }).length,
        nRec = all.filter(function (x) { return rh.indexOf(x.h) >= 0; }).length, v = hubView(), so = hubSort();
    var subs = subsOf(k);
    var search = '<div class="srx-fieldw srx-tbq">' + UI.search + '<input class="srx-field" type="search" id="srxHubQ" value="' + esc(HS.q) + '" placeholder="ابحث في خدمات القسم…" autocomplete="off" aria-label="ابحث في خدمات القسم"></div>';
    return '<div class="srx-tb"><div class="srx-tb-r" role="group" aria-label="تصفية الخدمات">' +
      chip("all", "جميع الخدمات", all.length, UI.grid) + chip("role", "المناسبة لدوري", nRole, SI.user) + chip("fav", "المفضلة", nFav, UI.star) + chip("recent", "المستخدمة مؤخرًا", nRec, UI.clock) + "</div>" +
      '<div class="srx-tb-l"><label class="srx-selw"><span class="srx-vh">ترتيب الخدمات</span><select class="srx-sel" id="srxSort" title="ترتيب الخدمات">' +
      [["def", "الترتيب الافتراضي"], ["name", "حسب الاسم"], ["recent", "آخر استخدام"], ["fav", "المفضلة أولًا"]].map(function (o) { return '<option value="' + o[0] + '"' + (so === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
      '</select></label><div class="srx-views" role="group" aria-label="طريقة العرض">' +
      [["grid", "البطاقات", SI.vGrid], ["list", "القائمة", SI.vList], ["compact", "العرض المدمج", SI.vCompact]].map(function (o) { return '<button type="button" data-hview="' + o[0] + '" aria-pressed="' + (v === o[0]) + '" aria-label="' + o[1] + '" title="' + o[1] + '">' + o[2] + "</button>"; }).join("") +
      "</div></div></div>" +
      '<div class="srx-tb2">' + (subs.length ? '<div class="srx-subs" role="group" aria-label="التصنيفات الفرعية"><button type="button" class="srx-chip3" data-hsub="" aria-pressed="' + !HS.sub + '">كل التصنيفات</button>' +
        subs.map(function (t) { var n = all.filter(function (x) { return subOf(x) === t; }).length; return '<button type="button" class="srx-chip3" data-hsub="' + esc(t) + '" aria-pressed="' + (HS.sub === t) + '">' + esc(t) + ' <span class="n">' + AR(n) + "</span></button>"; }).join("") + "</div>" : '<div class="srx-subs"></div>') + search + "</div>" +
      '<div class="srx-resbar"><span id="srxHubN" role="status" aria-live="polite"></span><button type="button" class="srx-link" data-hreset hidden>' + SI.reset + "إعادة ضبط التصفية</button></div>";
  }
  function catList(k) {
    var items = inCat(k), rh = recentHashes(), so = hubSort();
    if (HS.f === "role") items = items.filter(forRole);
    else if (HS.f === "fav") items = items.filter(function (x) { return isFav(x.h); });
    else if (HS.f === "recent") items = items.filter(function (x) { return rh.indexOf(x.h) >= 0; });
    if (HS.sub) items = items.filter(function (x) { return subOf(x) === HS.sub; });
    if (HS.q) { var ws = words(HS.q); items = items.filter(function (x) { return scoreOf(x, ws) > 0; }); }
    var idx = function (x) { var i = rh.indexOf(x.h); return i < 0 ? 999 : i; };
    if (so === "name") items.sort(function (a, b) { return a.t.localeCompare(b.t, "ar"); });
    else if (so === "recent" || (so === "def" && HS.f === "recent")) items.sort(function (a, b) { return idx(a) - idx(b); });
    else if (so === "fav") items.sort(function (a, b) { return (isFav(b.h) ? 1 : 0) - (isFav(a.h) ? 1 : 0); });
    else items = ordered(items);
    return items;
  }
  function catBody(k) {
    var items = catList(k);
    if (!items.length) {
      var msg = HS.q ? "لا توجد نتائج لـ«" + esc(HS.q) + "» بالتصفية الحالية." :
        HS.f === "fav" ? "لم تضف خدمات من هذا القسم إلى المفضلة بعد. اضغط النجمة في أي بطاقة لتجدها هنا." :
        HS.f === "recent" ? "لم تفتح خدمات من هذا القسم بعد. ستظهر هنا آخر الخدمات التي تستخدمها." :
        HS.f === "role" ? "لا توجد خدمات مقترحة لدورك في هذا القسم. كل الخدمات تبقى متاحة في «جميع الخدمات»." : "لا توجد خدمات بهذه التصفية.";
      return '<div class="srx-emptybox"><span class="srx-sh-ic">' + (HS.f === "fav" ? UI.star : HS.f === "recent" ? UI.clock : UI.search) + "</span><p>" + msg + "</p>" +
        '<div class="row"><button type="button" class="srx-btn sm" data-hreset>عرض جميع خدمات القسم</button>' +
        (HS.q ? '<button type="button" class="srx-btn sm ghost" data-srxfind="' + esc(HS.q) + '">ابحث عن «' + esc(HS.q) + "» في كل الصفحات</button>" : "") + "</div></div>";
    }
    var subs = subsOf(k);
    if (subs.length && !HS.sub && !HS.q && HS.f === "all" && hubSort() === "def") {
      return subs.map(function (t) {
        var g = items.filter(function (x) { return subOf(x) === t; });
        return g.length ? '<section class="srx-grp"><h2>' + esc(t) + " <small>" + cnt(g.length, k === "records" && g[0].kind === "record" ? RECS : SVC) + "</small></h2>" + svcGrid(g) + "</section>" : "";
      }).join("");
    }
    return svcGrid(items);
  }
  function paintCat(k, bar) {
    var page = document.getElementById("srxHub"); if (!page) return;
    if (bar) { var b = document.getElementById("srxHubBar"), had = document.activeElement && document.activeElement.id; b.innerHTML = hubBar(k); if (had) { var e = document.getElementById(had); if (e) { e.focus(); if (e.setSelectionRange) try { e.setSelectionRange(e.value.length, e.value.length); } catch (x) {} } } }
    var body = document.getElementById("srxHubBody"); body.innerHTML = catBody(k);
    body.className = "srx-cards v-" + hubView();
    var n = body.querySelectorAll(".srx-sc").length, ch = HS.f !== "all" || HS.sub || HS.q;
    document.getElementById("srxHubN").textContent = ch ? "تُعرض " + cnt(n, SVC) + " من " + AR(inCat(k).length) : cnt(n, k === "records" ? RECS : SVC);
    var r = page.querySelector(".srx-resbar [data-hreset]"); if (r) r.hidden = !ch;
  }
  function bindCat(k) {
    var page = document.getElementById("srxHub");
    page.addEventListener("click", function (e) {
      var t = e.target.closest("[data-hf],[data-hsub],[data-hview],[data-hreset],[data-srxstar]"); if (!t) return;
      if (t.hasAttribute("data-hf")) {
        var f = t.getAttribute("data-hf");
        if (f === "role" && !(role() && role() !== "all")) { toast("اختر دورك في المدرسة أولًا، ثم تظهر الخدمات المناسبة له"); openSettings(); return; }
        HS.f = HS.f === f && f !== "all" ? "all" : f; paintCat(k, true);
      } else if (t.hasAttribute("data-hsub")) { HS.sub = t.getAttribute("data-hsub"); paintCat(k, true); }
      else if (t.hasAttribute("data-hview")) { setPref("hubview", t.getAttribute("data-hview")); paintCat(k, true); }
      else if (t.hasAttribute("data-hreset")) { HS.f = "all"; HS.sub = ""; HS.q = ""; paintCat(k, true); }
      else if (t.classList.contains("srx-star")) {
        t.classList.remove("pop"); void t.offsetWidth; t.classList.add("pop");
        setTimeout(function () { if (HS.f === "fav" || hubSort() === "fav") paintCat(k, true); else { var bar = document.getElementById("srxHubBar"); var keep = HS; bar.innerHTML = hubBar(k); var n = page.querySelector(".srx-resbar [data-hreset]"); if (n) n.hidden = !(keep.f !== "all" || keep.sub || keep.q); paintCount(k); } }, 0);
      }
    });
    page.addEventListener("input", function (e) { if (e.target.id === "srxHubQ") { HS.q = e.target.value.trim(); paintCat(k); } });
    page.addEventListener("change", function (e) { if (e.target.id === "srxSort") { setPref("hubsort", e.target.value); paintCat(k, true); } });
  }
  function paintCount(k) { var body = document.getElementById("srxHubBody"), n = body.querySelectorAll(".srx-sc").length, ch = HS.f !== "all" || HS.sub || HS.q; document.getElementById("srxHubN").textContent = ch ? "تُعرض " + cnt(n, SVC) + " من " + AR(inCat(k).length) : cnt(n, k === "records" ? RECS : SVC); }

  function hubPage() {
    var m = /^#hub(?:-([\w]+))?$/.exec(location.hash || ""); if (!m) return;
    var k = m[1] || "", v = document.querySelector("main#view"); if (!v) return;
    if (k === "records") { location.replace("#pdf"); return; }
    var cur = document.getElementById("srxHub");
    if (cur && cur.getAttribute("data-k") === k) return;
    if (registry().length < 60) return;
    var c = catOf(k), html;
    if (k === "mine") {
      document.title = "المفضلة وآخر استخدام · السجلات المدرسية";
      html = crumbs([["المفضلة وآخر استخدام"]]) + '<header class="srx-ph">' + schoolIcon("star", "lg", null, UI.starOn) + '<div><h1>المفضلة وآخر استخدام</h1><p>ثبّت الخدمات المهمة لتظهر في القائمة الجانبية، وارجع بسرعة إلى ما فتحته مؤخرًا. لا يُحفظ هنا إلا أسماء الخدمات، ولا شيء من بيانات الطلاب.</p></div></header>' +
        '<div id="srxMine" data-full="1">' + mineLists(true) + "</div>";
    } else if (k && !c) { location.hash = "#hub"; return; }
    else if (k) {
      if (HS.k !== k) HS = { k: k, f: "all", sub: "", q: "" };
      document.title = c.t + " · السجلات المدرسية";
      html = crumbs([["مركز الخدمات", "#hub"], [c.t]]) + secHead(k, c) + '<div id="srxHubBar">' + hubBar(k) + '</div><div id="srxHubBody" class="srx-cards"></div>';
    }
    else {
      document.title = "مركز الخدمات · السجلات المدرسية";
      html = crumbs([["مركز الخدمات"]]) +
        '<header class="srx-ph">' + schoolIcon("services", "lg", null, icon("grid")) + "<div><h1>مركز الخدمات</h1><p>" +
        cnt(registry().filter(function (x) { return x.kind !== "record"; }).length, SVC) + " و" + cnt(inCat("records").filter(function (x) { return x.kind === "record"; }).length, RECS) + "، مصنفة في عشرة أقسام حسب طبيعة العمل المدرسي." + (role() && role() !== "all" ? " الخدمات المناسبة لدورك تظهر أولًا، وكل شيء يبقى متاحًا." : "") + "</p></div></header>" +
        filterBox("ابحث في كل الخدمات والسجلات…") + '<div id="srxHubBody" class="srx-cards v-grid">' + hubBody("", "") + "</div>";
    }
    v.innerHTML = '<div class="wrap srx-page" id="srxHub" data-k="' + k + '" data-srx-free>' + html + "</div>";
    if (k && k !== "mine") { bindCat(k); paintCat(k); }
    else {
      var q = document.getElementById("srxHubQ");
      if (q) q.addEventListener("input", function () {
        var b = document.getElementById("srxHubBody"); b.innerHTML = hubBody(k, q.value.trim());
        var n = b.querySelectorAll(".srx-sc").length; document.getElementById("srxHubN").textContent = q.value.trim() ? cnt(n, RES) : "";
      });
    }
    paintShell();
  }

  /* ---- 16i) Inner pages: breadcrumb instead of the "→ back" link ---- */
  function breadcrumb() {
    var head = document.querySelector("main#view > .wrap.panel-page > header"); if (!head) return;
    var page = head.parentNode; if (page.querySelector(":scope > .srx-bc")) return;
    var h = baseHash(), x = byHash(h), c = x && catOf(x.cat), back = head.querySelector(".backlink"), trail = [];
    if (c) trail.push([c.t, "#hub-" + c.k]);
    if (back) { var bh = back.getAttribute("href") || ""; if (bh && bh !== "#tools" && bh !== "#" && bh !== h) trail.push([back.textContent.replace(/^[\s→←]+/, "").trim(), bh]); }
    var h1 = head.querySelector("h1"); trail.push([(x && x.t) || (h1 && h1.textContent.trim()) || document.title]);
    page.insertAdjacentHTML("afterbegin", crumbs(trail));
    /* the service's 3D icon beside the page title (decorative; the title already names it) */
    if ((h === "#school-info" || h === "#letters") && !page.querySelector(".srx-esig-note")) {
      var es = null; try { es = JSON.parse(localStorage.getItem("sr-x-esig") || "null"); } catch (e) {}
      head.insertAdjacentHTML("afterend", '<div class="srx-esig-note">' + UI.doc + "<span>" + (es && es.src ? (es.on !== false ? "التوقيع الإلكتروني لمدير المدرسة مفعّل ويظهر في المستندات." : "التوقيع الإلكتروني محفوظ لكن إظهاره متوقف.") : "أضف التوقيع الإلكتروني لمدير المدرسة ليظهر تلقائيًا في القرارات والخطابات.") +
        '</span><button type="button" class="srx-btn sm" data-srx="esign">' + (es && es.src ? "إدارة التوقيع" : "إضافة التوقيع") + "</button></div>");
    }
    var ik = x || (/^#r-/.test(h) ? "records" : h === "#setup" ? "settings" : null);
    if (ik && h1 && !head.querySelector(":scope > .sx3")) { h1.insertAdjacentHTML("beforebegin", schoolIcon(ik, "lg")); head.classList.add("srx-th3"); }
  }

  /* ---- 16j) Sidebar, top bar, bottom navigation ---- */
  function si(h, ic, t, n) {
    return '<a class="srx-si" href="' + esc(h) + '" data-h="' + esc(h) + '" title="' + esc(t) + '"><span class="ic">' + (ic === "pin" ? kicon(ic) : schoolIcon(ic, "nav", null, kicon(ic))) + '</span><span class="tx">' + esc(t) + "</span>" + (n ? '<span class="n">' + AR(n) + "</span>" : "") + "</a>";
  }
  function sideHTML() {
    var pins = favs().filter(function (x) { return x.pin; }).slice(0, 6), open = opt("secs", "1") === "1";
    return '<div class="srx-side-in"><a class="srx-brand" href="#" aria-label="السجلات المدرسية: الرئيسية"><span class="srx-logo">' + UI.logo + '</span><span class="srx-bt"><b>السجلات المدرسية</b><small>' +
      esc(schoolName() || "منصتك المدرسية المتكاملة") + "</small></span></a>" +
      '<nav class="srx-snav" aria-label="القائمة الرئيسية">' + si("#", "home", "الرئيسية") + si("#hub", "grid", "مركز الخدمات") + si("#hub-records", "folder", "السجلات والنماذج", inCat("records").length) +
      '<button type="button" class="srx-sgh" aria-expanded="' + open + '" aria-controls="srxSecs">' + UI.down + "<span>الأقسام</span></button>" +
      '<div class="srx-sgb" id="srxSecs"' + (open ? "" : " hidden") + ">" + CATS.filter(function (c) { return c.k !== "records"; }).map(function (c) { return si("#hub-" + c.k, c.ic, c.s, inCat(c.k).length); }).join("") + "</div>" +
      '<div class="srx-slabel">مساحتي</div>' + si("#hub-mine", "star", "المفضلة وآخر استخدام") +
      pins.map(function (p) { var x = byHash(p.h); return si(p.h, "pin", x ? x.t : p.t); }).join("") + "</nav>" +
      '<div class="srx-sfoot">' + si("#school-info", "full", "بيانات المدرسة") + si("#backup", "backup", "النسخ الاحتياطي") +
      '<button type="button" class="srx-si" data-srxset title="الإعدادات"><span class="ic">' + schoolIcon("settings", "nav", null, UI.gear) + '</span><span class="tx">الإعدادات</span></button>' +
      '<button type="button" class="srx-si srx-collapse" data-srxcollapse aria-label="طي القائمة الجانبية" title="طي القائمة"><span class="ic">' + UI.side + '</span><span class="tx">طي القائمة</span></button></div></div>';
  }
  function topHTML() {
    return '<div class="srx-top-in"><button type="button" class="srx-ib srx-menu" data-srxmenu aria-label="فتح القائمة" aria-expanded="false" aria-controls="srxSide">' + UI.menu + "</button>" +
      '<a class="srx-tbrand" href="#"><span class="srx-logo">' + UI.logo + '</span><span><b>السجلات المدرسية</b><small id="srxTopSchool"></small></span></a>' +
      '<button type="button" class="srx-search" data-srxcmd aria-label="البحث الشامل (' + KEY + ')" aria-keyshortcuts="' + (MAC ? "Meta+K" : "Control+K") + '">' + UI.search + "<span>ابحث عن خدمة أو سجل أو مهمة…</span><kbd>" + KEY + "</kbd></button>" +
      '<span class="srx-tsp"></span><span class="srx-net" id="srxNet" role="status"></span><span class="srx-ntw-slot" id="srxNtwSlot"></span>' +
      '<button type="button" class="srx-ib" data-srxtheme aria-label="الوضع الليلي" aria-pressed="false"></button>' +
      '<a class="srx-ib srx-fav-top" href="#hub-mine" aria-label="المفضلة" title="المفضلة">' + UI.star + "</a>" +
      '<button type="button" class="srx-ib" data-srxset aria-label="الإعدادات" title="الإعدادات">' + UI.gear + "</button></div>";
  }
  function bnavHTML() {
    return '<nav class="srx-bnav" id="srxBnav" aria-label="التنقل السفلي" data-srx-free>' +
      '<a href="#" data-h="#">' + UI.home + "الرئيسية</a>" + '<a href="#hub" data-h="#hub">' + UI.grid + "الخدمات</a>" +
      '<a href="#hub-mine" data-h="#hub-mine">' + UI.star + "المفضلة</a>" + '<button type="button" data-srxset>' + UI.gear + "الإعدادات</button></nav>";
  }
  function ensureShell() {
    var H = document.documentElement;
    if (!document.getElementById("srxSide")) {
      if (!document.body || registry().length < 60) return false;
      var side = document.createElement("aside"); side.className = "srx-side"; side.id = "srxSide"; side.setAttribute("aria-label", "القائمة الجانبية"); side.setAttribute("data-srx-free", "");
      side.innerHTML = sideHTML();
      var top = document.createElement("header"); top.className = "srx-top"; top.id = "srxTop"; top.setAttribute("data-srx-free", ""); top.innerHTML = topHTML();
      var scrim = document.createElement("div"); scrim.className = "srx-scrim"; scrim.setAttribute("data-srxscrim", "");
      var anchor = document.getElementById("srxLicBar");
      document.body.insertBefore(top, anchor ? anchor.nextSibling : document.body.firstChild);
      document.body.appendChild(scrim); document.body.appendChild(side);
      document.body.insertAdjacentHTML("beforeend", bnavHTML());
      var ntw = document.querySelector("header.bar .ntw"); if (ntw) document.getElementById("srxNtwSlot").appendChild(ntw);
      var oldTab = document.getElementById("srxTab"); if (oldTab) oldTab.remove();
      H.classList.add("srx-shell"); H.classList.toggle("srx-col", opt("side", "") === "col");
      footerLinks(); paintNet(); syncDark();
    }
    return true;
  }
  function paintShell() {
    var side = document.getElementById("srxSide"); if (!side) return;
    var open = side.querySelector(".srx-sgb"), scroll = side.querySelector(".srx-side-in").scrollTop;
    side.innerHTML = sideHTML(); side.querySelector(".srx-side-in").scrollTop = scroll;
    if (open) { /* keep the section group's state */ }
    var ts = document.getElementById("srxTopSchool"); if (ts) ts.textContent = schoolName();
    paintActive();
  }
  function paintActive() {
    var h = location.hash || "#", b = baseHash() || "#", x = byHash(b), cat = /^#(r-|pdf)/.test(h) ? "records" : (x ? x.cat : (/^#hub-(\w+)/.exec(b) || [])[1]);
    if (b === "#tools") cat = "";
    [].forEach.call(document.querySelectorAll(".srx-si[data-h], .srx-bnav [data-h]"), function (a) {
      var ah = a.getAttribute("data-h"), on = ah === h || ah === b || (ah === "#" && h === "#") || (a.closest(".srx-bnav") && ah === "#hub" && /^#hub(?!-mine)/.test(h));
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      a.classList.toggle("in", !on && !!cat && ah === "#hub-" + cat);
    });
    var home = h === "#" || !location.hash; document.documentElement.classList.toggle("srx-home", home);
    if (!home) document.documentElement.classList.remove("srx-herosearch");
  }
  function footerLinks() {
    var w = document.querySelector("#credit .wrap"); if (!w || w.querySelector(".srx-flinks")) return;
    var wa = document.getElementById("waLink");
    w.insertAdjacentHTML("afterbegin", '<nav class="srx-flinks" aria-label="روابط الموقع"><a href="#help">المساعدة</a><a href="#news">ما الجديد</a><a href="#terms">الشروط والخصوصية</a>' +
      (wa ? '<a href="' + esc(wa.href) + '" target="_blank" rel="noopener">التواصل والاقتراحات عبر واتساب</a>' : "") + "</nav>");
  }
  function paintNet() {
    var n = document.getElementById("srxNet"); if (!n) return;
    var on = navigator.onLine !== false;
    n.classList.toggle("off", !on);
    n.textContent = on ? "متصل" : "دون اتصال";
    n.title = on ? "متصل بالإنترنت. بياناتك محفوظة على هذا الجهاز." : "دون اتصال بالإنترنت: المنصة تعمل على جهازك وبياناتك محفوظة فيه.";
  }
  addEventListener("online", paintNet); addEventListener("offline", paintNet);

  /* ---- 16k) Theme: the app's own setting (sr-read.theme: "light", "dark", or absent = follow the system) ---- */
  var mqDark = matchMedia("(prefers-color-scheme: dark)");
  function readPrefs() { try { return JSON.parse(localStorage.getItem("sr-read") || "{}") || {}; } catch (e) { return {}; } }
  function themeMode() { var t = readPrefs().theme; return t === "light" || t === "dark" ? t : "auto"; }
  function isDark() { var t = document.documentElement.getAttribute("data-theme"); return t === "dark" || (t !== "light" && mqDark.matches); }
  function syncDark() {
    var d = isDark(), H = document.documentElement; H.classList.toggle("srx-dark", d);
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", d ? "#0F1716" : "#103C33");
    paintTheme();
  }
  function paintTheme() {
    var b = document.querySelector("[data-srxtheme]"); if (!b) return;
    var dark = document.documentElement.classList.contains("srx-dark");
    b.innerHTML = dark ? UI.sun : UI.moon; b.setAttribute("aria-pressed", dark); b.setAttribute("aria-label", dark ? "الوضع الفاتح" : "الوضع الليلي"); b.title = dark ? "الوضع الفاتح" : "الوضع الليلي";
  }
  function setTheme(t) {
    var r = readPrefs(); if (t === "auto") delete r.theme; else r.theme = t;
    try { localStorage.setItem("sr-read", JSON.stringify(r)); } catch (e) {}
    var dm = SR("dm"); if (typeof dm === "function") dm(); else if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t);
    syncDark();
  }
  if (mqDark.addEventListener) mqDark.addEventListener("change", syncDark);
  new MutationObserver(syncDark).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });   /* the reading panel changes it too */
  syncDark();

  /* ---- 16k2) Dates inside tables stay on one line ----
     A Hijri date such as ٦/‏٧/‏١٤٤٨هـ carries direction marks, so the browser neither wraps it nor widens
     its column: it spills over the next cell. Short cells holding a date are marked and kept on one line,
     which makes the column grow to fit. Text and data are untouched (only a class is added). */
  var DATE_RE = /[0-9٠-٩]{1,4}\s*\/[‎‏]?\s*[0-9٠-٩]{1,2}\s*\/[‎‏]?\s*[0-9٠-٩]{1,4}/;
  function markDateCells(root) {
    if (!root || !root.querySelectorAll) return;
    var tds = root.tagName === "TD" ? [root] : root.querySelectorAll("td");
    for (var i = 0; i < tds.length; i++) {
      var td = tds[i];
      if (td.classList.contains("srx-dcell") || td.querySelector("input,select,textarea,table")) continue;
      var t = td.textContent; if (t.length > 40 || !DATE_RE.test(t)) continue;
      td.classList.add("srx-dcell");
    }
  }
  /* runs as soon as tables are inserted (before a PDF capture of the same content) */
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var a = ms[i].addedNodes; for (var j = 0; j < a.length; j++) { var n = a[j]; if (n.nodeType === 3) n = n.parentElement && n.parentElement.closest("td"); if (n && n.nodeType === 1) markDateCells(n); } }
  }).observe(document.body, { childList: true, subtree: true });
  markDateCells(document.body);

  /* ---- 16l) Settings ---- */
  function openSettings() {
    var Hs = SR("Hs") || {}, r = role() || "all", t = themeMode(), Rp = typeof Rec !== "undefined" && Rec;
    var roles = [["all", "الكل"]].concat(Object.keys(Hs).map(function (k) { return [k, Hs[k].r]; }));
    var m = modal('<div class="srx-set"><h2>الإعدادات</h2><p class="srx-sub">تُحفظ على هذا الجهاز فقط.</p>' +
      "<h3>المظهر</h3>" + '<div class="srx-seg" role="group" aria-label="المظهر">' + [["light", "فاتح"], ["dark", "داكن"], ["auto", "حسب النظام"]].map(function (o) { return '<button type="button" data-theme="' + o[0] + '" aria-pressed="' + (o[0] === t) + '">' + o[1] + "</button>"; }).join("") + "</div>" +
      "<h3>دورك في المدرسة</h3>" + '<p class="srx-sub" style="margin-top:-4px">يرتّب الخدمات المقترحة لك أولًا. لا يخفي أي خدمة ولا يمنح صلاحيات.</p><div class="srx-roles" role="group" aria-label="دورك في المدرسة">' +
      roles.map(function (o) { return '<button type="button" data-role="' + o[0] + '" aria-pressed="' + (o[0] === r) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>" +
      "<h3>القراءة والأدوات</h3>" + '<div class="srx-slist">' +
      '<button type="button" data-s="read">' + UI.text + "<span>إعدادات القراءة: حجم الخط والتباين</span></button>" +
      '<button type="button" data-s="qr">' + UI.qr + "<span>رمز QR في ملفات PDF للسجلات</span><em>" + (opt("qr", "1") === "1" ? "مفعّل" : "متوقف") + "</em></button>" +
      (Rp ? '<button type="button" data-s="voice">' + UI.mic + "<span>الكتابة بالصوت</span><em>" + (opt("voice", "1") === "1" ? "مفعّلة" : "متوقفة") + "</em></button>" : "") +
      '<button type="button" data-s="quick">' + UI.grid + "<span>تخصيص الخدمات السريعة</span></button>" +
      '<button type="button" data-s="clear">' + UI.trash + "<span>مسح سجل الاستخدام</span><em>" + AR(jget(REC_KEY).length) + "</em></button></div>" +
      "<h3>البيانات والبرنامج</h3>" + '<div class="srx-slist">' +
      '<a href="#school-info" data-close>' + icon("full") + "<span>بيانات المدرسة</span></a>" +
      '<a href="#backup" data-close>' + icon("backup") + "<span>النسخ الاحتياطي والعمل الجماعي</span></a>" +
      '<button type="button" data-s="lic">' + UI.key + "<span>الاشتراك والتفعيل</span></button>" +
      (isInstalled() ? "" : '<button type="button" data-s="install">' + UI.app + "<span>تثبيت البرنامج على الجهاز</span></button>") +
      (window.__srApp ? '<button type="button" data-s="update">' + UI.sync + "<span>التحقق من وجود تحديث</span></button>" : "") +
      '<a href="#help" data-close>' + icon("help") + "<span>المساعدة والأسئلة الشائعة</span></a></div>" +
      '<div class="srx-row"><button class="srx-btn" data-close>إغلاق</button></div></div>');
    m.el.querySelector(".srx-box").classList.add("srx-sheet");
    m.el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-theme")) { setTheme(b.getAttribute("data-theme")); [].forEach.call(m.el.querySelectorAll("[data-theme]"), function (x) { x.setAttribute("aria-pressed", x === b); }); return; }
      if (b.hasAttribute("data-role")) {
        var v = b.getAttribute("data-role"); try { localStorage.setItem("sr-hubrole", JSON.stringify(v)); } catch (er) {}
        [].forEach.call(m.el.querySelectorAll("[data-role]"), function (x) { x.setAttribute("aria-pressed", x === b); });
        toast("✓ رُتّبت الخدمات المقترحة حسب دورك"); dispatchEvent(new HashChangeEvent("hashchange")); return;
      }
      var s = b.getAttribute("data-s"); if (!s) return;
      if (s === "read") { m.close(); var rb = document.getElementById("readBtn"); if (rb) rb.click(); }
      else if (s === "qr" || s === "voice") {
        var on = opt(s, "1") === "1"; setOpt(s, on ? "0" : "1"); b.querySelector("em").textContent = s === "qr" ? (on ? "متوقف" : "مفعّل") : (on ? "متوقفة" : "مفعّلة");
        if (s === "voice" && on) { var mc = document.getElementById("srxMic"); if (mc) mc.classList.remove("on"); }
      }
      else if (s === "quick") { m.close(); openQuickEditor(); }
      else if (s === "clear") { clearRecent(); b.querySelector("em").textContent = AR(0); }
      else { m.close(); runAction(s); }
    });
  }

  /* ---- 16m) Events ---- */
  function drawer(open) {
    var H = document.documentElement; H.classList.toggle("srx-drawer", open);
    var b = document.querySelector("[data-srxmenu]"); if (b) b.setAttribute("aria-expanded", open);
    if (open) { var f = document.querySelector("#srxSide .srx-si"); if (f) f.focus(); }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-srxcmd],[data-srxset],[data-srxmenu],[data-srxscrim],[data-srxtheme],[data-srxcollapse],.srx-sgh,[data-srxstar],[data-srxpin],[data-srxunfav],[data-srxclear],[data-srxquick],[data-srxfind]");
    if (!t) { if (e.target.closest("#srxSide a")) drawer(false); return; }
    e.preventDefault();
    if (t.hasAttribute("data-srxcmd")) openPalette();
    else if (t.hasAttribute("data-srxset")) { drawer(false); openSettings(); }
    else if (t.hasAttribute("data-srxmenu")) drawer(!document.documentElement.classList.contains("srx-drawer"));
    else if (t.hasAttribute("data-srxscrim")) drawer(false);
    else if (t.hasAttribute("data-srxtheme")) setTheme(isDark() ? "light" : "dark");
    else if (t.hasAttribute("data-srxcollapse")) { var col = !document.documentElement.classList.contains("srx-col"); setOpt("side", col ? "col" : ""); document.documentElement.classList.toggle("srx-col", col); }
    else if (t.classList.contains("srx-sgh")) { var o = t.getAttribute("aria-expanded") !== "true"; setOpt("secs", o ? "1" : "0"); t.setAttribute("aria-expanded", o); document.getElementById("srxSecs").hidden = !o; }
    else if (t.hasAttribute("data-srxstar")) { var h = t.getAttribute("data-srxstar"); setFav(h, !isFav(h)); }
    else if (t.hasAttribute("data-srxpin")) setPin(t.getAttribute("data-srxpin"));
    else if (t.hasAttribute("data-srxunfav")) setFav(t.getAttribute("data-srxunfav"), false);
    else if (t.hasAttribute("data-srxclear")) { if (confirm("مسح سجل آخر استخدام من هذا الجهاز؟ لا تتأثر بياناتك ولا المفضلة.")) clearRecent(); }
    else if (t.hasAttribute("data-srxquick")) openQuickEditor();
    else if (t.hasAttribute("data-srxfind")) fullSearch(t.getAttribute("data-srxfind"));
  });
  addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && /^k$/i.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); if (cmd) cmd.close(); else openPalette(); return; }
    if (e.key === "Escape" && document.documentElement.classList.contains("srx-drawer")) { drawer(false); return; }
    var a = document.activeElement;
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !(a && (/INPUT|SELECT|TEXTAREA/.test(a.tagName) || a.isContentEditable)) && !document.querySelector(".srx-ov")) { e.preventDefault(); e.stopImmediatePropagation(); openPalette(); }
  }, true);
  addEventListener("hashchange", function () { drawer(false); paintActive(); });
  addEventListener("resize", function () { if (innerWidth >= 1100) drawer(false); });

  function shellInject() {
    if (!ensureShell()) return;
    paintActive(); homeShell(); hubPage(); pdfPage(); breadcrumb();
    var ts = document.getElementById("srxTopSchool"); if (ts && ts.textContent !== schoolName()) { ts.textContent = schoolName(); paintShell(); }
  }


  function workspaceInject() { try { shellInject(); favButton(); findSuggest(); } catch (e) { if (window.console) console.error(e); } }

  /* ---------- injection into the app's pages ---------- */
  var ICON = { update: "🔄", lic: "🔑", install: "💻", tree: "🌳", merge: "🔀", qr: "▦", voice: "🎤", cards: "🪪" };
  function toolCard(id, color, title, desc, extra) {
    return '<a class="tcard2" href="#tools" data-srx="' + id + '" style="--c:#0E5C55;--tc:' + color + '"><span class="ti" style="font-size:24px">' + ICON[id] +
      '</span><span class="tx"><b>' + title + "</b><span>" + desc + "</span>" + (extra || "") + "</span></a>";
  }
  function inject() {
    try { attDecorate(); homeCalm(); morningGreet(); } catch (e) {}
    workspaceInject();
    if (/^#weekprep/.test(location.hash)) { clearTimeout(prepTimer); prepTimer = setTimeout(prepHints, 200); }
    var first = document.querySelector(".panel-page .tsec");
    if (first && /^#tools$/.test(location.hash) && !document.getElementById("srxTools")) {
      var qrOn = opt("qr", "1") === "1", vOn = opt("voice", "1") === "1";
      first.insertAdjacentHTML("beforebegin", '<section class="tsec" id="srxTools" style="--c:#0E5C55"><h2 class="tsh"><span class="tse">✨</span>أدوات جديدة</h2><div class="tgrid2">' +
        '<a class="tcard2" href="#backup" style="--c:#0E5C55;--tc:#2f7a8c"><span class="ti" style="font-size:24px">👥</span><span class="tx"><b>العمل الجماعي بين المنسوبين</b><span>كل منسوب يرسل عمله، ويدمجه قائد المدرسة على جهازه، دون خادم ودون أن يطغى قديم على جديد.</span></span></a>' +
        (window.__srApp ? toolCard("update", "#2f7a8c", "تحديث البرنامج", "تحقّق من وجود إصدار أحدث. لا يتصل البرنامج بالإنترنت إلا عند ضغطك هنا.") : "") +
        toolCard("lic", "#a0712b", "الاشتراك والتفعيل", "تجربة مجانية ٣٠ يومًا، ثم اشتراك لكل مدرسة برمز واحد لكل أجهزتها.", '<span class="srx-sw" id="srxLicStat"></span>') +
        (isInstalled() ? "" : toolCard("install", "#0e5c55", "تثبيت البرنامج على الجهاز", "أيقونة على جهازك تفتح السجلات في نافذة مستقلة وتعمل دون إنترنت.")) +
        toolCard("cards", "#0e5c55", "بطاقات الطلاب وماسح التأخر", "اطبع بطاقة برمز لكل طالب، وامسح بطاقات المتأخرين بكاميرا الجوال فيُسجَّلون فورًا.") +
        toolCard("tree", "#2e9e5b", "شجرة الإنجاز", "صورة لإنجاز مدرستك: ورقة لكل سجل تخضرّ مع إنجازه، جاهزة للمشاركة.") +
        toolCard("merge", "#3d7eb9", "دمج نسختين احتياطيتين", "اجمع عمل أكثر من جهاز (القائد والوكيل مثلًا) في ملف واحد.") +
        toolCard("qr", "#15445a", "رمز QR في ملفات PDF", "رمز صغير أعلى كل صفحة في ملفات PDF للسجلات، يفتح السجل نفسه على الموقع عند مسحه بالجوال.", '<span class="srx-sw">' + (qrOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") +
        (Rec ? toolCard("voice", "#c1873a", "الكتابة بالصوت", "زر ميكروفون يظهر عند الكتابة في أي خانة، فيكتب ما تقوله بالعربية.", '<span class="srx-sw">' + (vOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") : "") + "</div></section>");
    }
    var tabs = document.querySelector(".panel-page .tabs2");
    if (tabs && /^#attendance$/.test(location.hash) && !document.getElementById("srxScanBtn")) {
      tabs.insertAdjacentHTML("beforebegin", '<div class="row-actions" style="margin-bottom:10px"><button type="button" class="btn primary" id="srxScanBtn">📷 مسح بطاقات المتأخرين</button><button type="button" class="btn" data-srx="cards">🪪 طباعة بطاقات الطلاب</button></div>');
    }
    var mhead = document.querySelector(".panel-page > header");
    if (TTS && mhead && /^#morning$/.test(location.hash) && !document.getElementById("srxListen")) {
      mhead.insertAdjacentHTML("beforeend", '<div class="row-actions srx-speakers"><button type="button" class="btn primary" id="srxListen">🔊 استمع إلى ملخص اليوم</button></div>');
    }
    var bhead = document.querySelector(".panel-page > header");
    if (bhead && /^#backup$/.test(location.hash) && !document.getElementById("srxTeam")) { bhead.insertAdjacentHTML("afterend", teamCard()); renderTeam(); }
    if (document.getElementById("srxLicStat") && !document.getElementById("srxLicStat").textContent) licPaint();
    if (!document.getElementById("srxLicBar") && (locked() || licState.mode === "trial")) licPaint();
    var rtools = document.querySelector(".paper .ph .tools");
    if (rtools && /^#r-/.test(location.hash) && !rtools.querySelector("#srxShare") && window.CompressionStream) {
      rtools.insertAdjacentHTML("beforeend", '<button class="btn" id="srxShare" type="button">🔗 مشاركة للاطلاع</button>');
    }
    var acts = document.querySelector(".panel-page .row-actions");
    if (acts && /^#visitfile$/.test(location.hash) && !acts.querySelector("#srxPres")) {
      acts.insertAdjacentHTML("afterbegin", '<button type="button" class="btn primary" id="srxPres">🖥️ عرض تقديمي للمشرف</button>');
    }
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-srx]");
    if (c) {
      e.preventDefault();
      var id = c.getAttribute("data-srx");
      if (id === "update") openUpdate();
      else if (id === "lic") openLicense();
      else if (id === "install") openInstall();
      else if (id === "cards") openCards();
      else if (id === "tree") openTree();
      else if (id === "merge") openMerge();
      else if (id === "esign") { if (window.__srEsig) window.__srEsig(); }
      else if (id === "qr" || id === "voice") {
        var on = opt(id, "1") === "1"; setOpt(id, on ? "0" : "1");
        c.querySelector(".srx-sw").textContent = on ? "○ متوقف — اضغط للتفعيل" : "● مفعّل — اضغط للإيقاف";
        if (id === "voice" && on) { var mc = document.getElementById("srxMic"); if (mc) mc.classList.remove("on"); }
        toast(id === "qr" ? (on ? "أُوقف رمز QR في ملفات PDF" : "فُعّل رمز QR في ملفات PDF") : (on ? "أُوقفت الكتابة بالصوت" : "فُعّلت الكتابة بالصوت"));
      }
      return;
    }
    if (e.target.closest("#srxPres")) openPresentation();
    if (e.target.closest("#srxScanBtn")) openScanner();
    if (e.target.closest("#srxShare")) openShare();
    if (e.target.closest("#srxListen")) speakMorning();
    if (e.target.closest("#srxSendWork")) sendWork();
    if (e.target.closest("#srxImportWork")) importWork();
    if (e.target.closest("#srxUndoMerge")) undoMerge();
  });
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  addEventListener("hashchange", function () { setTimeout(inject, 50); setTimeout(inject, 400); setTimeout(inject, 1200); });
  setTimeout(inject, 400); setTimeout(inject, 1500);
  inject();
})();
