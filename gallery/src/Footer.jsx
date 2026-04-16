    import React from 'react'
    import Button from './Button'

    const Footer = ( {setPage,setLimit,page,limit} ) => {
      const handlePage = () => {
                setPage(page + 1) 
      setLimit(limit + 20)   
      }
      return (
        <div>
            <div className="w-[100%] p-10 h-[100px] bg-gray-200 flex items-center justify-center">
    <Button title="1"
    onClick={() =>   {
handlePage()
    }}/>
    <Button title="2"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="3"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="4"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="5"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="6"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="7"
        onClick={() =>   {
handlePage()
    }}
    />
    <Button title="8"
        onClick={() =>   {
handlePage()
    }}
    />
            </div>
        </div>
      )
    }

    export default Footer