<?php

use Carbon_Fields\Container;
use Carbon_Fields\Field;

add_action( 'carbon_fields_register_fields', 'theme_navbar_fields' );
function theme_navbar_fields() {
    Container::make( 'theme_options', __( 'Header Settings' ) )
        ->add_fields( array(
            Field::make( 'text', 'nav_logo', __( 'Logo Text' ) )
                ->set_default_value( 'Logo' ),
            Field::make( 'complex', 'nav_links', __( 'Navigation Links' ) )
                ->set_layout( 'tabbed-vertical' )
                ->add_fields( array(
                    Field::make( 'text', 'label', __( 'Link Label' ) ),
                    Field::make( 'text', 'url', __( 'Link URL' ) )
                        ->set_default_value( '#' ),
                ) ),
        ) );
}
