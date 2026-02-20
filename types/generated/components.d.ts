import type { Schema, Struct } from '@strapi/strapi';

export interface BasicAbout extends Struct.ComponentSchema {
  collectionName: 'components_basic_abouts';
  info: {
    displayName: 'About';
    icon: 'database';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface BasicBanner extends Struct.ComponentSchema {
  collectionName: 'components_basic_banners';
  info: {
    displayName: 'Banner';
    icon: 'archive';
  };
  attributes: {
    banner_image: Schema.Attribute.Media<'images'>;
    banner_link: Schema.Attribute.String;
    banner_text: Schema.Attribute.String;
  };
}

export interface BasicReview extends Struct.ComponentSchema {
  collectionName: 'components_basic_reviews';
  info: {
    displayName: 'Review';
    icon: 'crown';
  };
  attributes: {
    content: Schema.Attribute.Component<'basic.review-card', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    title: Schema.Attribute.String;
  };
}

export interface BasicReviewCard extends Struct.ComponentSchema {
  collectionName: 'components_basic_review_cards';
  info: {
    displayName: 'Review Card';
    icon: 'star';
  };
  attributes: {
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    review_description: Schema.Attribute.Text;
    user_name: Schema.Attribute.String;
  };
}

export interface BasicService extends Struct.ComponentSchema {
  collectionName: 'components_basic_services';
  info: {
    displayName: 'Service';
    icon: 'server';
  };
  attributes: {
    content: Schema.Attribute.Component<'basic.service-card', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    title: Schema.Attribute.String;
  };
}

export interface BasicServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_basic_service_cards';
  info: {
    displayName: 'Service Card';
    icon: 'cast';
  };
  attributes: {
    description: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'basic.about': BasicAbout;
      'basic.banner': BasicBanner;
      'basic.review': BasicReview;
      'basic.review-card': BasicReviewCard;
      'basic.service': BasicService;
      'basic.service-card': BasicServiceCard;
    }
  }
}
