<?php

    $database= new mysqli("localhost","root","","hospital_db");
    if ($database->connect_error){
        die("Connection failed:  ".$database->connect_error);
    }

?>