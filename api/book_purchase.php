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
            // $path = explode('/',$_SERVER['REQUEST_URI']);
            // // print_r($_SERVER['REQUEST_URI']);die();
            // if(isset($path[4]) && is_numeric($path[4])){
            //     $sql = mysqli_query($conn,"select * from book where id =".$path[4]);
            //     if(mysqli_num_rows($sql) > 0){
            //         while($row = mysqli_fetch_array($sql)){
            //             $json_array['book_data']=array("id"=>$row['id'],"name"=>$row['name'],"author"=>$row['author'],"price"=>$row['price'],"language_id"=>$row['language_id'],"image"=>$row['image'],"is_active"=>$row['is_active']);
            //             // print_r($row);die();
            //         }
            //         echo json_encode($json_array['book_data']);
            //         return;
            //     }else{
            //         echo json_encode(["result"=>"please check the data"]);
            //         return;
            //     }
            // }else{
            //      $sql = mysqli_query($conn,"select book.*,language.name as language from book join language on language.id=book.language_id"); 
            // }
            //     // echo "<pre>";print_r($path[4]);die();

            //     if(mysqli_num_rows($sql) > 0){
            //         while($row = mysqli_fetch_array($sql)){
            //             $json_array['book_data'][]=array("id"=>$row['id'],"name"=>$row['name'],"author"=>$row['author'],"price"=>$row['price'],"language"=>$row['language'],"image"=>$row['image'],"is_active"=>$row['is_active']);
            //             // print_r($row);die();
            //         }
            //         echo json_encode($json_array['book_data']);
            //         return;
            //     }else{
            //         $json_array['book_data'][]="blank";
            //         echo json_encode($json_array['book_data']);
            //         // echo json_encode(["result"=>"please check the data"]);
            //         return;
            //     }
            // // }

            break;
        case "POST":
            // if(isset($_FILES['image'])){
            //     $image = time().$_FILES['image']['name'];
            //     $image_temp = $_FILES['image']['tmp_name'];
            //     $destination = $_SERVER['DOCUMENT_ROOT'].'/codewar/public/book_img/'.$image;
            // }elseif(isset($_POST['image'])){
            //     $image = $_POST['image'];
            // }
            // print_r($_FILES);die();
                $payment_by =  $_POST['name'];
                $phone =  $_POST['phone'];
                $amount =  $_POST['price'];
                $address =  $_POST['address'];
                $quantity =  $_POST['quantity'];
                $email =  $_POST['email'];
                // echo "<pre>";print_r($_POST);die();
            
                if(isset($_POST['id'])){
                    $book_id =  $_POST['id'];
                }
            // print_r($name);die();
            $sql='';
            // print_r($movie_id);die();
            // if(!empty($book_id)){
            //     $sql=$update_sql= mysqli_query($conn,"update book set name='$name',author='$author',price='$price',language_id='$language_id',image='$image',is_active='$is_active' where id='$book_id' ");
            // }else{
                $sql=$insert_sql= mysqli_query($conn,"insert into purchase_book(book_id,payment_by,phone,email,amount,address,quantity) values ('$book_id','$payment_by','$phone','$email','$amount','$address','$quantity')");
            // }
            // echo json_encode(["success"=>"Movie added successfully"]);
            // return;


            if($sql){
                // if(isset($destination)){
                //     move_uploaded_file($image_temp,$destination);
                // }
                // if(isset($update_sql)){
                //     echo json_encode(["updated"=>"Book Updated successfully"]);
                // }elseif(isset($insert_sql)){
                    $check = mysqli_fetch_array(mysqli_query($conn, "select name from book where id=".$book_id));
                    $bookname = $check['name'];

                    echo json_encode(["inserted"=>"Book added successfully","bookname"=>$bookname]);
                // }
            }else{
                echo json_encode(["error"=>"Please, check the data"]);
            }

            break;
        case "DELETE":
            $path = explode('/',$_SERVER['REQUEST_URI']);
            if(isset($path[4]) && is_numeric($path[4])){
                $sql = mysqli_query($conn,"delete from upcoming where id =".$path[4]);
                if(isset($sql)){
                    echo json_encode(["deleted"=>"Movie Deleted successfully"]);
                    return;
                }
            }else{
                echo json_encode(["error"=>"Something wrong.Please, Try Again"]);
                return;
            }
            break;
    }
