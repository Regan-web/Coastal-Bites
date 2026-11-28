//to obtain a new refresh token after the user logs in
let accessToken = null;

const refreshAccessToken = async () => {
    try{
    const response = await fetch('/lecom/refreshAccessToken', {
       method: 'POST',
       credentials: 'include'
    });

   
    const data = await response.json();

    if(!data.success ){
     window.location.href = '/';
        throw new Error(`Null token`);//sending the error message to catch
    }
    accessToken = data.accessToken;

    return accessToken;
} catch (error) {
    throw error;
}
}

refreshAccessToken();