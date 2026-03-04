<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Document</title>
</head>
<body>
<style>
    body{background-color: burlywood}
    h1{color: blueviolet}
    h2,h3{color: crimson}
    p{color: forestgreen}
</style>
    <?="<h1>Naam: {$jouwNaam}</h1>" ?>
    <?="<h3>StudentNummer: {$jouwStudentNummer}</h3>"?>
    <?="<h2>Klas: {$jouwKlas}</h2>"?>
    <?="<p>Leerlijnen: {$jouwLeerlijnen}</p>"?>

    <p>Mijn volledige cijferlijst:
        <?php foreach ($mijnCijfers as $cijfer) { ?>
            <?=$cijfer?> -
        <?php
            }
        ?>
    </p>
</body>
</html>
