<nav>
  <div class="nav-wrapper">
    <a href="<?php echo home_url(); ?>" class="brand-logo">
      <?php echo esc_html( carbon_get_theme_option( 'nav_logo' ) ); ?>
    </a>

    <ul id="nav-mobile" class="right hide-on-med-and-down">
      <?php 
      $links = carbon_get_theme_option( 'nav_links' );
      if ( $links ) :
        foreach ( $links as $link ) : ?>
          <li>
            <a href="<?php echo esc_url( $link['url'] ); ?>">
              <?php echo esc_html( $link['label'] ); ?>
            </a>
          </li>
        <?php endforeach; 
      endif; ?>
    </ul>
  </div>
</nav>
