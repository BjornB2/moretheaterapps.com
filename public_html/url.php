<html>
	<?php include('includes/head.php'); ?>
	<script>
		const url = new URLSearchParams(window.location.search).get('url');
		if (url) {
			window.location.replace('https://www.youtube.com/redirect?q=' + encodeURIComponent(url));
		}
	</script>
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
