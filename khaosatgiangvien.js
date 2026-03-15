//hàm hiển thị tgian khi gửi form
function getCurrentDateTime(){
    const now=new Date();
    const date=now.toLocaleDateString();
    const time=now.toLocaleTimeString();
    document.getElementById('submitTime').innerText=date+" "+time;
}
//khi tải trang hoàn tất, lấy ngày giờ hiện tại
window.onload=function(){
    getCurrentDateTime();
}
//hàm tính điểm trung bình
function Tinhdiemtrungbinh(){
    let sum=0;
    let count=0;
    for(let i=1;i<=11;i++){
        //lấy giá trị check của từng tiêu chí. giá trị check thì bỏ trong dấu ` `
        let value=$(`input[name="tc${i}"]:checked`).val();      //value đang ở string
        //nếu có check:
        if(value){
            sum+=parseInt(value);
            //.val() luôn lấy giá trị string nên dùng hàm pareInt để chuyển chuỗi sang số
            count++;
        }
    }
    //nếu count=11 thì hiện ra kết quả điểm trung bình luôn ko cần nhấn submit, nếu chưa tick hết thì để trống
    if(count===11){
        let dtb=(sum/11).toFixed(2);   
        //hiện ra điểm trung bình luôn
        $('#dtb').text("Trung bình điểm của giảng viên: " +dtb);
    }
    
}
//hàm hiện dữ liệu JSON
function sendForm(){
    //tạo object rỗng để lưu điểm của từng tiêu chí
        let criteria={};
        let count=0;
    for(let i=1;i<=11;i++){
        //lấy điểm (gtri) của từng tiêu chí
        let value=$(`input[name="tc${i}"]:checked`).val();
        if(value){
            count++;
        }
        criteria["Tiêu chí " +i]=value;
        
    }
    if(count<11){
        alert('Vui lòng đánh giá đầy đủ!')
        return;
    }
    const data={
        
        courseName: $('#monInput').val(),
        teacherName: $('#giangvienInput').val(),
        studentName: $('#sinhvienInput').val(),
        submitTime: $('#submitTime').text(),
        //vì đây là text trong span nên dùng text chứ kp val
        criteria: criteria,
        averageScore: $('#dtb').text().replace("Trung bình điểm của giảng viên: ","")

    };
    $('#jsonTitle').show;
    $('#jsonOutput').show;
    $('#jsonOutput').text(JSON.stringify(data, null,2));
    //thêm null vì nếu để data ko thì nó sẽ phân chia kiểu dữ liệu giống câu 1
}


//sự kiện: nhấn nút gửi khảo sát, tính điểm trung bình
$(document).ready(function(){
    $('#sendButton').on('click',sendForm);
    $('input[type=radio]').change(function(){
        Tinhdiemtrungbinh();
    })
})