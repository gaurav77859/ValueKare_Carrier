import mongoose from 'mongoose';
import { IGallery } from '../types';
export declare const Gallery: mongoose.Model<IGallery, {}, {}, {}, mongoose.Document<unknown, {}, IGallery, {}, {}> & IGallery & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Gallery.d.ts.map