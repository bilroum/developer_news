import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Link } from "@inertiajs/react";
import FlashMessage from "../../Components/FlashMessage";
import { useForm } from "@inertiajs/react";
import DashboardLayout from "../../Components/DashboardLayout";
import useFlashMessage from "../../hooks/useFlashMessage";
import Pagination from "../../Components/Pagination";

function index({ posts }) {
    const { flashMessage, flashType, setFlashMessage } = useFlashMessage();
    const { delete: destroy } = useForm();

    function handleDelete(e, post) {
        e.preventDefault();
        if (confirm("Are you sure you want to delete this post?")) {
            destroy(`/posts/${post.id}?from=dashboard`);
        }
    }

    console.log(posts);

    return (
        <>
            {flashMessage && (
                <FlashMessage
                    message={flashMessage}
                    type={flashType}
                    onClose={() => setFlashMessage("")}
                />
            )}

            <DashboardLayout>
                {/* Posts*/}
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                    My blog posts
                </h2>
                <div className="flex flex-col space-y-12">
                    {posts.data.length > 0
                        ? posts.data.map((post) => (
                              <div
                                  key={post.id}
                                  className="border-b-2 border-gray-100 p-4 flex flex-col md:flex-row md:justify-between md:items-center gap-2"
                              >
                                  <Link>{post.title}</Link>
                                  <div className="flex gap-4">
                                      {/* Edit Button */}
                                      {post.can.update && (
                                          <Link
                                              href={`/posts/${post.id}/edit?from=dashboard`}
                                              className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center hover:bg-teal-700 transition"
                                          >
                                              <FontAwesomeIcon
                                                  icon={faEdit}
                                                  className="mr-2"
                                              />
                                              Edit
                                          </Link>
                                      )}

                                      {/* Delete Button */}
                                      {post.can.delete && (
                                          <form
                                              onSubmit={(e) =>
                                                  handleDelete(e, post)
                                              }
                                          >
                                              <button
                                                  type="submit"
                                                  className="bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center hover:bg-red-800 hover:cursor-pointer transition"
                                              >
                                                  <FontAwesomeIcon
                                                      icon={faTrash}
                                                      className="mr-2"
                                                  />
                                                  Delete
                                              </button>
                                          </form>
                                      )}
                                  </div>
                              </div>
                          ))
                        : "No posts created yet."}
                </div>

                <Pagination posts={posts}/>
            </DashboardLayout>
        </>
    );
}

export default index;
