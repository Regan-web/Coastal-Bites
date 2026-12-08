export const refreshToken = async () => {
    try{

    const response = await fetch('/refreshtoken' , {
        method: 'POST',
        credentials: 'include'
    });

  const data = await response.json();

  if(!data.success){
    //we logout the user if the request fails
     window.location.href = '/login'; 

    //confirming that the refresh request failed
    return false;
  }


  //confirm that the refresh token request succeded
  return true;

} catch (error) {
    console.log('Refresh failed');
    window.location.href = '/login';
    return false;
}
}
