import React, { useState, useEffect } from "react";
import DashboardLayout from "../../Components/DashboardLayout";
import { Link, useForm } from "@inertiajs/react";
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FlashMessage from "../../Components/FlashMessage";
import { usePage } from "@inertiajs/react";

export default function savedPosts({ posts }) {
    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(flash?.message || "");
    const [flashType, setFlashType] = useState(flash?.type || "success");

    useEffect(() => {
        if (flash?.message) {
            setFlashMessage(flash.message);
            setFlashType(flash.type || "success");
        }
    }, [flash]);
    const { post: sendPost } = useForm();

    function handleDeleteSavedPost(postId) {
        sendPost(`/posts/${postId}/toggle-save`);
    }
    return (
        <>
            <FlashMessage
                message={flashMessage}
                type={flashType}
                onClose={() => setFlashMessage("")}
            />
            <DashboardLayout>
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                    Saved Posts
                </h2>

                <div className="flex flex-col space-y-12">
                    {posts.data
                        ? posts.data.map((savedPost) => (
                              <div
                                  key={savedPost.id}
                                  className="border-b-2 border-gray-100 p-4 flex flex-col md:flex-row md:justify-between md:items-center gap-2"
                              >
                                  <Link>{savedPost.title}</Link>
                                  <div className="flex gap-4">
                                      {/* Edit Button */}

                                      <button
                                          onClick={() =>
                                              handleDeleteSavedPost(
                                                  savedPost.id
                                              )
                                          }
                                          className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center hover:bg-teal-700 transition"
                                      >
                                          <FontAwesomeIcon
                                              icon={regularBookmark}
                                              className="mr-2"
                                          />
                                          Unsave
                                      </button>
                                  </div>
                              </div>
                          ))
                        : "No posts saved."}
                </div>
            </DashboardLayout>
        </>
    );
}
