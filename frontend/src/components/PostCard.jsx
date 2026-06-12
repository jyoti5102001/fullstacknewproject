const PostCard = ({
    post,
    showButtons,
    onDelete,
    onEdit
}) => {

    return (

        <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-200 "
            
        >

            <h2 className="text-2xl font-bold text-gray-800 mb-2">{post.title}</h2>

            <p className="text-gray-600 mb-4">{post.description}</p>

          
                <strong className="font-semibold text-blue-600">
                    {post.user?.name}
                </strong>
          

            {
                showButtons && (
                    <div className="flex gap-3">
                        <button
                            onClick={() => onEdit(post)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition duration-300"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => onDelete(post._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
                        >
                            Delete
                        </button>
                    </div>
                )
            }

        </div>
    );
};

export default PostCard;