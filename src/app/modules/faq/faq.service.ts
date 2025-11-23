import { IFAQ } from "./faq.interface";
import { FAQ } from "./faq.model";


const createFAQ = async (data: IFAQ) => {
  return await FAQ.create(data);
};

const getAllFAQs = async () => {
  return await FAQ.find().sort({ createdAt: -1 });
};

const deleteFAQ = async (id: string) => {
  return await FAQ.findByIdAndDelete(id);
};

export const FAQService = {
  createFAQ,
  getAllFAQs,
  deleteFAQ,
};
