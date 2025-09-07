export interface ContactMessageBase{
    name?: string;
    email?: string;
    category: string;
    message: string;
}
export interface ContactMessage extends ContactMessageBase{
    _id:string;
    user?: string;
    reply: string;
    isRead: boolean;
    isReplied: boolean;
    isReplyRead:boolean;
}

export interface  MessageResponse{
    message: string;
    data: ContactMessage;
}
export interface  MessagesResponse{
    message: string;
    data: ContactMessage[];
}