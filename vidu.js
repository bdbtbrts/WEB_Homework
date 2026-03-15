//lưu số thứ tự lúc chưa nhập gì là 0
let userIndex=0;

//hàm lưu thông tin
function saveInfoUser(){
    //lấy thông tin (tên và địa chỉ) của người dùng lúc nhập vào
    const userName=$('#nameInput').val();
    const userAdd=$('#addInput').val();
    
    //nếu bị thiếu thông tin thì thông báo phải nhập đầy đủ
    if(userName.trim()===""||userAdd.trim()==="") {
        alert("Vui lòng nhập đầy đủ địa chỉ!");
        return;
    }

    //tạo object lưu tên + địa chỉ
    const userInfo={
        name: userName,
        add: userAdd,
    }

    //paste dữ liệu qua JSON
    const userJSON=JSON.stringify(userInfo);
    //gọi hàm add to table để thêm dữ liệu vào bảng
    Addtotable(userName, userAdd, userJSON);

    //khi nhập xong thì dữ liệu nhập chuyển vô trong bảng và trên ô nhập trở thành rỗng, 
    $('#nameInput').val('');
    $('#addInput').val('');
};
//hàm thêm dữ liệu vào bảng
function Addtotable(userName, userAdd, userJSON){
    userIndex++;            //tăng STT lên 1 đơn vị

    //gọi id usertable để thêm hàng dữ liệu vào body của bảng
    const table=$('#userTable tbody');
    const newRow = 
    `<tr>
        <td>${userIndex}</td>
        <td>${userName}</td>,
        <td>${userAdd}</td>,
        <td>${userJSON}</td>,
        <td><input type="checkbox" class="deleteCheckbox" onchange="toggleDeleteInput()"></input></td>
    </tr>`;
    //hàng input cuối để thêm nút tick vào cột xóa, onchange là nút có thể tick xong bỏ tick
    table.append(newRow);       //thêm hàng mới vào cột
}

//hàm toggle: để lấy ra hết những check box
function toggleDeleteInput(){
    const checkboxes=$('.deleteCheckbox');
    let anyCheck=false;

    checkboxes.each(function(){
        if($(this).is(':checked')){
            anyCheck=true;
        }
    });
    $('#deleteIndex').prop('disabled', anyCheck);
}

//hàm delete người dùng dựa trên checkbox hoặc STT
function deleteUser(){
    //lấy hết những check box dù có tick hay khôngc
    const checkboxes=$('.deleteCheckbox');
    //lấy phần body của bảng
    const table=$('#userTable tbody');
    let anyCheck=false;

    //duyệt các check box từ dưới bảng lên
    for(let i=checkboxes.length-1;i>=0;i--){
        if(checkboxes[i].checked){          //nếu ô đó có check
            anyCheck=true;
            $(checkboxes[i].closest('tr')).remove();        //xóa hàng có check đó
            userIndex--;

        }
    }
    //nếu không có checkbox nào tick thì xóa theo số thứ tự đc nhập (ưu tiên xóa theo checkbox hơn)
    if(!anyCheck){
        const deleteIndex=$('#deleteIndex').val(); //lấy giá trị của số thứ tự đc xóa
        //nếu ko nhập cx ko tick thì cảnh báo
        if(deleteIndex.trim()==""||deleteIndex<=0){
            alert("Vui lòng nhập chỉ số hợp lệ");
            return;
        }
        
        $('#userTable tbody tr').eq(deleteIndex-1).remove();
        //gọi hàm xóa hàng
        userIndex--;
    }
    //cập nhật là STT sau khi xóa
    function updateRowIndexes(){
    $('#userTable tbody tr').each(function(index){
        $(this).find('td:first').text(index+1);
    });
}
}

//sự kiện: nhấn nút lưu thông tin & xóa người dùng
$(document).ready(function(){
    //sự kiện nút bấm trên màn hình
    $('#saveButton').on('click',saveInfoUser);
    $('#deleteButton').on('click',deleteUser);

    //sự kiện nút bấm trên bàn phím (dùng cho form thông tin)
    $('#userForm').on('keydown',function(event){
        if(event.key==='Enter'){
            event.preventDefault();     //ngăn chặn sự kiện khác khi nhấn nút enter
            saveInfoUser();
        }
    })
})