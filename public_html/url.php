<?php
$url = $_GET['url'];
if ($url){
header('Location: https://www.youtube.com/redirect?q='. $url);
}
?>
<html>
	<?php include('includes/head.php'); ?>
	<body>
		<?php include('includes/headerurl.php'); ?>
			<center>
	      <form action="" method="get">
	        <input type="text" id="url" name="url" value="https://">
	        <input type="submit" value="Go">
	      </form>
		</center>
		<?php include('includes/footer.php'); ?>
	</body>
</html>
