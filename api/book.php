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
            if(isset($path[4]) && is_numeric($path[4])){
                $sql = mysqli_query($conn,"select * from book where id =".$path[4]);
                if(mysqli_num_rows($sql) > 0){
                    while($row = mysqli_fetch_array($sql)){
                        $json_array['book_data']=array("id"=>$row['id'],"name"=>$row['name'],"author"=>$row['author'],"price"=>$row['price'],"language_id"=>$row['language_id'],"image"=>$row['image'],"is_active"=>$row['is_active'],"description"=>$row['description']);
                        // print_r($row);die();
                    }
                    echo json_encode($json_array['book_data']);
                    return;
                }else{
                    echo json_encode(["result"=>"please check the data"]);
                    return;
                }
            }elseif(isset($path[4]) && $path[4] == 'admin'){
                $sql = mysqli_query($conn,"select book.*,language.name as language from book join language on language.id=book.language_id "); 
            }else{
                 $sql = mysqli_query($conn,"select book.*,language.name as language from book join language on language.id=book.language_id where book.is_active =1"); 
            }
                // echo "<pre>";print_r($path[4]);die();

                if(mysqli_num_rows($sql) > 0){
                    while($row = mysqli_fetch_array($sql)){
                        $json_array['book_data'][]=array("id"=>$row['id'],"name"=>$row['name'],"author"=>$row['author'],"price"=>$row['price'],"language"=>$row['language'],"image"=>$row['image'],"is_active"=>$row['is_active'],"description"=>$row['description']);
                        // print_r($row);die();
                    }
                    echo json_encode($json_array['book_data']);
                    return;
                }else{
                    $json_array['book_data'][]="blank";
                    echo json_encode($json_array['book_data']);
                    // echo json_encode(["result"=>"please check the data"]);
                    return;
                }
            // }

            break;
        case "POST":
            if(isset($_FILES['image'])){
                $image = time().$_FILES['image']['name'];
                $image_temp = $_FILES['image']['tmp_name'];
                $destination = $_SERVER['DOCUMENT_ROOT'].'/codewar/public/book_img/'.$image;
            }elseif(isset($_POST['image'])){
                $image = $_POST['image'];
            }
            // print_r($_FILES);die();
                $name =  $_POST['name'];
                $author =  $_POST['author'];
                $price =  $_POST['price'];
                $language_id =  $_POST['language_id'];
                $is_active =  $_POST['is_active'];
                $description =  $_POST['description'];
              
            
                if(isset($_POST['id'])){
                    $book_id =  $_POST['id'];
                }
            // print_r($name);die();
            $sql='';
            // print_r($movie_id);die();
            if(!empty($book_id)){
                $sql=$update_sql= mysqli_query($conn,"update book set name='$name',author='$author',price='$price',language_id='$language_id',image='$image',is_active='$is_active',description='$description' where id='$book_id' ");
            }else{
                $sql=$insert_sql= mysqli_query($conn,"insert into book(name,author,price,language_id,image,is_active,description) values ('$name','$author','$price','$language_id','$image','$is_active','$description')");
            }
            // echo json_encode(["success"=>"Movie added successfully"]);
            // return;
            if($sql){
                if(isset($destination)){
                    move_uploaded_file($image_temp,$destination);
                }
                if(isset($update_sql)){
                    echo json_encode(["updated"=>"Book Updated successfully"]);
                }elseif(isset($insert_sql)){
                    echo json_encode(["inserted"=>"Book added successfully"]);
                }
            }else{
                echo json_encode(["error"=>"Please, check the data"]);
            }

            break;
        case "DELETE":
            $path = explode('/',$_SERVER['REQUEST_URI']);
            if(isset($path[4]) && is_numeric($path[4])){
                // print_r($path[4]);die();
                $sql = mysqli_query($conn,"delete from book where id =".$path[4]);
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
