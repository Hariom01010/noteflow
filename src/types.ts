export type Notes = {
    id: string;
    title: string;
    isDirty: boolean;
    createdAt: string;
    updatedAt: string;
    pinned: boolean;
    archived: boolean;
    doc?: any;
    text?: string;
    html?: string;
}