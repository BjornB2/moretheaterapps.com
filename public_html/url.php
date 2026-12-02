<!doctype html>
<html lang="en">
  <?php include('includes/head.php'); ?>
  <body class="secondary-page">
    <a class="back-link" href="index.html">← All apps</a>
    <main class="url-panel">
      <?php include('includes/headerurl.php'); ?>
      <form class="url-form" action="url.html" method="get">
        <label for="url">Website address</label>
        <div class="url-fields">
          <input type="text" inputmode="url" id="url" name="url" placeholder="example.com" autocomplete="url" autocapitalize="none" spellcheck="false" required aria-describedby="url-hint url-error">
          <button type="submit">Open website <span aria-hidden="true">↗</span></button>
        </div>
        <p class="field-hint" id="url-hint">You can leave out https://</p>
        <p class="field-error" id="url-error" role="alert" hidden></p>
      </form>
    </main>
    <?php include('includes/footer.php'); ?>
  </body>
</html>
