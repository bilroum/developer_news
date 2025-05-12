import { useForm, router } from "@inertiajs/react";
import React from "react";
import PostForm from "../Components/PostForm";

// TODO:
// title annd content fixxen
function Edit({ post }) {
    const initialData = {
        title: post.title || "",
        content: post.content || "",
        tags: post.tags || "",
        image_url: post.image_url || null, // or the URL if you want to show existing image
    };
    const { data, setData, errors, setErrors, processing } =
        useForm(initialData);
    const searchParams = new URLSearchParams(window.location.search);
    const from = searchParams.get("from");

    function handleSubmit(e) {
        e.preventDefault();
        console.log(data); // Check data here

        // Create FormData object
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("content", data.content);
        formData.append("tags", data.tags);

        // If an image is uploaded, add it to the form data
        if (data.image_url instanceof File) {
            formData.append("image_url", data.image_url);
        }
        formData.append("_method", "put"); // 👈 spoof PUT request

        // Add 'from' value if present in query
        if (from) {
            formData.append("from", from);
        }
        // Send FormData using put
        router.post(`/posts/${post.id}`, formData, {
            forceFormData: true,
            onSuccess: () => {
                // Reset fields or show message
                console.log("ok");
            },
        });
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
