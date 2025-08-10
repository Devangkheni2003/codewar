<?php
    error_reporting(E_ALL);
    ini_set('display_errors',1);
    header('Access-Control-Allow-Origin:*');
    header('Access-Control-Allow-Headers:*');
    header('Access-Control-Allow-Methods:*');

    $conn=mysqli_connect("localhost","root","","codewar");
    if($conn===false){
        die('ERROR: Could not Connect'.mysqli_connect_error());
    }else{
        // echo "connect successfully";
    }

    $method=$_SERVER['REQUEST_METHOD'];
    switch($method)
    {
        case "GET":
            $path = explode('/',$_SERVER['REQUEST_URI']);                
            $sql = mysqli_query($conn,"select * from contact_us");
            if(mysqli_num_rows($sql) > 0){
                while($row = mysqli_fetch_array($sql)){
                    $json_array['contact_data'][]=array("id"=>$row['id'],"name"=>$row['name'],"email"=>$row['email'],"phone"=>$row['phone'],"message"=>$row['message'],"date"=>date("d-m-Y",strtotime($row['created_time'])),"time"=>date("h:i a",strtotime($row['created_time'])));
                    // print_r($row);die();
                }
                echo json_encode($json_array['contact_data']);
                return;
            }else{
                $json_array['contact_data'][]="blank";
                echo json_encode($json_array['contact_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }

            break;
        case "POST":
            $logindata = json_decode(file_get_contents("php://input"));
            $name = isset($logindata->name) ? $logindata->name:'';
            $email =  isset($logindata->email) ? $logindata->email:'';
            $phone =  isset($logindata->phone) ? $logindata->phone:'';
            $message =  isset($logindata->message) ? $logindata->message:'';

            $sql= mysqli_query($conn,"insert into contact_us(name,email,phone,message) values ('$name','$email','$phone','$message')");

            if($sql){
                echo json_encode(["inserted"=>"Movie added successfully"]);
            }else{
                echo json_encode(["error"=>"Please, check the data"]);
            }

            break;
        case "DELETE":

            break;
    }
