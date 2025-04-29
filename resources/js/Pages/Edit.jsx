import { useForm } from "@inertiajs/react";
import React from "react";
import PostForm from "../Components/PostForm";

function Edit({ post }) {
    const { data, setData, put, errors, setErrors, processing } = useForm(post);
    const searchParams = new URLSearchParams(window.location.search);
    const from = searchParams.get("from");

    function handleSubmit(e) {
        e.preventDefault();
        put(`/posts/${post.id}?from=${from}`);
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
                    isEditing
                />
            </div>
        </>
    );
}

export default Edit;
