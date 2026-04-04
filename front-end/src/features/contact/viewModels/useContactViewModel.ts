import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormData } from "../schemas/contact.schema";

export function useContactViewModel() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const formOptions = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form submitted", data);
      setSubmitSuccess(true);
      formOptions.reset();
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    ...formOptions,
    isSubmitting,
    submitSuccess,
    onSubmit: formOptions.handleSubmit(onSubmit),
  };
}
