function json2Form(json) {
    var str = [];
    for (var p in json) {
    str.push(encodeURIComponent(p) + "=" + encodeURIComponent(json[p]));
    }
    return str.join("&");
   }

   /*
  *获取指定日期的前一天，后一天
  *date 代表指定的日期，格式：2018-09-27
  *day 传-1表始前一天，传1表始后一天
  */
const getNextPreDate = function getNextPreDate(date, day) {
    var dd = new Date(date);
    dd.setDate(dd.getDate() + day);
    var y = dd.getFullYear();
    var m = dd.getMonth() + 1 < 10 ? "0" + (dd.getMonth() + 1) : dd.getMonth() + 1;
    var d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate();
    return y + "-" + m + "-" + d;
  };


   module.exports = {
    json2Form: json2Form,
    getNextPreDate: getNextPreDate
   }