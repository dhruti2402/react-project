export const handleApiError = (error) => {

  let message = "Something went wrong!";

  if (error.response) {

    const status = error.response.status;

    switch (status) {

      case 400:
        message = "Bad request!";
        break;

      case 401:
        message = "Unauthorized! Please login.";
        break;

      case 403:
        message = "You don't have permission.";
        break;

      case 404:
        message = "Requested resource not found.";
        break;

      case 500:
        message = "Internal server error.";
        break;

      default:
        message = error.response.data?.message || "API request failed.";
    }

  } else if (error.request) {

    message = "Server is not responding. Please try again.";

  } else if (error.code === "ECONNABORTED") {

    message = "Request timeout. Please try again.";

  } else {

    message = error.message;
  }

  return {
    message,
    status: error.response?.status || null,
    originalError: error,
  };

};