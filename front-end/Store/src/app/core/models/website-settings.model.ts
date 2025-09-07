export interface SocialLink {
    _id: string;
    name: string;
    url: string;
}

export interface WebSiteSettings {
    siteName: string;
    companyEmail: {
        email: string;
        password: string;
        service: string;
    }
    phone: string;
    address: string;
    aboutUs: string;
    logoUrl: string;
    coverUrl: string;
    socialLinks: SocialLink[];
}

export interface SettingsResponse{
    message: string;
    data:WebSiteSettings;
}