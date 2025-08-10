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
            // print_r($_SERVER['REQUEST_URI']);die();
            // if(isset($path[4]) && is_numeric($path[4])){
                
                $sql = mysqli_query($conn,"select * from settings where id = 1");
                if(mysqli_num_rows($sql) > 0){
                    while($row = mysqli_fetch_array($sql)){
                        $json_array['movie_data']=array("id"=>$row['id'],"name"=>$row['site_name'],"metatitle"=>$row['meta_title'],"logo"=>$row['logo'],"facebook_link"=>$row['facebook_link'],"instragram_link"=>$row['instragram_link'],"twitter_link"=>$row['twitter_link'],"contact_no"=>$row['contact_no'],"email"=>$row['email'],"address"=>$row['address'],"about"=>$row['about']);
                        // print_r($row);die();
                    }
                    echo json_encode($json_array['movie_data']);
                    return;
                }else{
                    echo json_encode(["result"=>"please check the data"]);
                    return;
                }

            break;
        case "POST":
            if(isset($_FILES['logo'])){
                $logo = time().$_FILES['logo']['name'];
                $logo_temp = $_FILES['logo']['tmp_name'];
                $destination_1 = $_SERVER['DOCUMENT_ROOT'].'/codewar/public/picture/'.$logo;
            }elseif(isset($_POST['logo'])){
                $logo = $_POST['logo'];
            }
                $site_name =  $_POST['site_name'];
                $metatitle =  $_POST['metatitle'];
                $address =  $_POST['address'];
                $facebook_link =  $_POST['facebook_link'];
                $instragram_link =  $_POST['instragram_link'];
                $twitter_link =  $_POST['twitter_link'];
                $contact_no =  $_POST['contact_no'];
                $email =  $_POST['email'];
                $about =  $_POST['about'];
                // print_r($_POST['id']);die();
            
                // if(isset($_POST['id'])){
                //     $movie_id =  $_POST['id'];
                // }
            // $MoviePostdata = json_decode(file_get_contents("php://input"));

            // print_r($_FILES['image']).'<br>';
            // print_r($status);die();
            // $sql='';
            // print_r($site_name);die();
            // if(!empty($movie_id)){
                $sql=$update_sql= mysqli_query($conn,"update settings set	site_name='$site_name',meta_title='$metatitle',logo='$logo',facebook_link='$facebook_link',instragram_link='$instragram_link',twitter_link='$twitter_link',contact_no='$contact_no',email='$email',address='$address',about='$about' where id=1 ");
            // }else{
                // $sql=$insert_sql= mysqli_query($conn,"insert into settings(site_name,meta_title,logo,facebook_link,instragram_link,twitter_link,contact_no,email,about) values ('$site_name','$metatitle','$logo','$facebook_link','$instragram_link','$twitter_link','$contact_no','$email','$about')");
            // }
            // echo json_encode(["success"=>"Movie added successfully"]);
            // return;
            if($sql){
                if(isset($destination_1)){
                    move_uploaded_file($logo_temp,$destination_1);
                }

                if(isset($update_sql)){
                    echo json_encode(["updated"=>"Movie Updated successfully"]);
                }elseif(isset($insert_sql)){
                    echo json_encode(["inserted"=>"Movie added successfully"]);
                }

            }else{
                echo json_encode(["error"=>"Please, check the data"]);
            }

            break;
        case "DELETE":
            
            break;
    }
