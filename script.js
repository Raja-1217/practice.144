function updateclock(){
    let now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    if(h<10)h ="0"+h;
    if(m<10)m ="0"+m;
    if(s<10)s ="0"+s;

    let time = h +":" + m +":"+s;

    let day = now.toDateString();

    document.getElementById("time").innerHTML = time;
    document.getElementById("date").innerHTML = day;
}
setInterval(updateclock,1000) 