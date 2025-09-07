import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { Login } from './public/login/login';
import { Register } from './public/register/register';
import { Public } from './public/public';
import { User } from './user/user';
import { Admin } from './admin/admin';
import { Home } from './public/home/home';
import { Products } from './public/products/products';
import { ContactUs } from './public/contact-us/contact-us';
import { FAQ } from './public/faq/faq';
import { Cart } from './public/cart/cart';
import { ProductDetails } from './public/product-details/product-details';
import { HomeDashboard } from './admin/home-dashboard/home-dashboard';
import { Profile } from './user/profile/profile';
import { Orders } from './user/orders/orders';
import { OrderDetails } from './user/order-details/order-details';
import { Messages } from './user/messages/messages';
import { Notifications } from './user/notifications/notifications';
import { Checkout } from './user/checkout/checkout';
import { FaqsDashboard } from './admin/faqs-dashboard/faqs-dashboard';
import { MessagesDashboard } from './admin/messages-dashboard/messages-dashboard';
import { MessageDetailsDashboard } from './admin/message-details-dashboard/message-details-dashboard';
import { ProductsDashboard } from './admin/products-dashboard/products-dashboard';
import { ProductDetailsDashboard } from './admin/product-details-dashboard/product-details-dashboard';
import { TestimonialsDashboard } from './admin/testimonials-dashboard/testimonials-dashboard';
import { WebsiteSettingsDashboard } from './admin/website-settings-dashboard/website-settings-dashboard';
import { OrdersDashboard } from './admin/orders-dashboard/orders-dashboard';
import { OrderDetailsDashboard } from './admin/order-details-dashboard/order-details-dashboard';

export const routes: Routes = [
    {
        path: '',
        component: Public,
        children: [
           { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: Home },
            { path: 'products', component: Products },
            { path: ':targetAudience/:category/:subcategory/:route', component: ProductDetails },
            { path: 'contact', component: ContactUs },
            { path: 'FAQ', component: FAQ },
            { path: 'mycart', component: Cart },
            {path: 'login',component: Login},
            { path: 'register', component: Register},

        ]

    },
    {
        path: 'user',
        component: User,
        children: [
           { path: 'myprofile',component:Profile },
            { path: 'myorders',component:Orders },
            { path: 'order/:orderNumber', component:OrderDetails},
            { path: 'checkout',component:Checkout }, 
            { path: 'myactivity',component:Messages }, 
            { path: 'notifications',component:Notifications }, 

        ],
        canActivate: [authGuard]
    },
    {
        path: 'admin',
        component: Admin,
        children: [
            { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },
            { path: 'Dashboard', component: HomeDashboard },
            { path: 'products', component: ProductsDashboard },
            { path: ':targetAudience/:category/:subcategory/:route', component: ProductDetailsDashboard },
            { path: 'orders', component: OrdersDashboard },
            { path: 'order/:orderNumber', component: OrderDetailsDashboard },
            { path: 'faq', component: FaqsDashboard },
            { path: 'messages', component: MessagesDashboard },
            { path: 'message/:messageId', component: MessageDetailsDashboard },
            { path: 'testimonials', component: TestimonialsDashboard },
            { path: 'settings', component: WebsiteSettingsDashboard },
        ],
        canActivate: [authGuard, adminGuard]
    },
    { path: '**', redirectTo: '' }
];

