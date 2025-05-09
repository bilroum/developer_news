import React from "react";
import Layout from "../Layouts/Layout";
import { useForm } from "@inertiajs/react";
import PostForm from "../Components/PostForm";

export default function Create() {
    const { data, setData, post, errors, setErrors, processing } = useForm({
        title: "",
        content: " ",
        tags: "",
    });

    function handleSubmit(e) {
        e.preventDefault();
        post("/posts");
        console.log(data);
    }
    return (
        <>
            <div className="flex flex-col justify-center items-center py-12 px-8">
                <PostForm
                    data={data}
                    setData={setData}
                    handleSubmit={handleSubmit}
                    errors={errors}
                    processing={processing}
                />
            </div>
        </>
    );
}
