import { useFormik } from "formik";
import { useState } from "react";
import Dialog from "../../../components/dialog/dialog";
import { db } from "../../../firebase";
import { addDoc, collection } from "firebase/firestore";
import { motion } from "framer-motion";
import { Animation } from "../../../config/animationConfig";
import content from "../../../content/content.json";

function Contact() {
  const [loading, setLoading] = useState<boolean>(false);
  const [showDialog, setShowDialog] = useState(false);
  const [desc, setDesc] = useState<string>("");

  async function submitDetails(values: {
    name: string;
    email: string;
    mobile: string;
    message: string;
  }) {
    setDesc(content.contact_status_submitting);
    setShowDialog(true);
    setLoading(true);
    try {
      await addDoc(collection(db, "requests"), values);
      setDesc(content.contact_status_success);
      setLoading(false);
      setTimeout(() => {
        setShowDialog(false);
      }, 2000);
    } catch (error) {
      console.log(error);

      setDesc(content.contact_status_error);
      setLoading(false);
    } finally {
      formik.resetForm();
    }
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobile: "",
      message: "",
    },
    onSubmit: (values) => submitDetails(values),
  });
  return (
    <div
      id='contact'
      className='pagePadding flex items-center justify-center bg-opacity-50 bg-bgContact bg-center bg-no-repeat py-16 sm:py-28'
    >
      <Dialog
        title={content.contact_dialog_title}
        description={desc}
        showLoader={true}
        isLoading={loading}
        onChangeLoading={setLoading}
        setShowDialog={setShowDialog}
        showDialog={showDialog}
      />
      <div className='flex w-[min(85vw,500px)] flex-col items-stretch justify-center rounded-xl text-center'>
        <div className='relative flex h-[2.6rem] items-center justify-center rounded-t-2xl bg-black'>
          <div className='absolute start-5 top-3 space-x-2'>
            <span className='inline-block h-4 w-4 rounded-full bg-yellow-500'></span>
            <span className='inline-block h-4 w-4 rounded-full bg-red-500'></span>
            <span className='inline-block h-4 w-4 rounded-full bg-green-500'></span>
          </div>
          <p className='absolute self-center '>{content.contact_title}</p>
        </div>
        <div className='glass-card flex flex-col items-stretch gap-y-5 rounded-b-2xl rounded-t-none p-6 py-8 sm:px-8'>
          <motion.input
            initial={{ x: -120 }}
            whileInView={{ x: 0 }}
            transition={{ duration: Animation.delay }}
            id='name'
            name='name'
            placeholder={content.contact_form_name_placeholder}
            type='text'
            onChange={formik.handleChange}
            value={formik.values.name}
            className='glass-card p-6'
          />
          <motion.input
            initial={{ x: 120 }}
            whileInView={{ x: 0 }}
            transition={{ duration: Animation.delay }}
            id='email'
            name='email'
            type='email'
            placeholder={content.contact_form_email_placeholder}
            onChange={formik.handleChange}
            className='glass-card p-6'
            value={formik.values.email}
          />

          <motion.input
            initial={{ x: -120 }}
            whileInView={{ x: 0 }}
            transition={{ duration: Animation.delay }}
            id='mobile'
            name='mobile'
            type='mobile'
            placeholder={content.contact_form_mobile_placeholder}
            onChange={formik.handleChange}
            className='glass-card p-6'
            value={formik.values.mobile}
          />

          <motion.textarea
            initial={{ x: 120 }}
            whileInView={{ x: 0 }}
            transition={{ duration: Animation.delay }}
            id='message'
            name='message'
            value={formik.values.message}
            onChange={formik.handleChange}
            placeholder={content.contact_form_message_placeholder}
            className='glass-card px-6 py-3'
            rows={10}
          />

          <motion.button
            initial={{ x: -120 }}
            whileInView={{ x: 0 }}
            transition={{ duration: Animation.delay }}
            type='submit'
            className='normalBtn glass-card mt-4'
            onClick={() => formik.handleSubmit()}
          >
            {content.contact_form_submit_button}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
