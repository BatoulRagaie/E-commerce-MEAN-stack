export interface FAQ{
    _id: string;
    question: string;
    answer: string;
    category: string;
    isActive: boolean;
    order:number;
    open?: boolean;
}
export interface newFAQ{

    question: string;
    answer: string;
    category: string;
    isActive: boolean;
    order:number;
    open?: boolean;
}

export interface FAQResponse{
    message: string;
    data?: FAQ;
}
export interface FAQsResponse{
    message: string;
    data: FAQ[];
}