import { WalletClient, WERR_REVIEW_ACTIONS } from "@bsv/sdk"; // Add WalletClient Import 

import { createToken, queryTokens } from "hello-tokens"; // Add Create Token and Query token from hello

const wallet = new WalletClient('json-api', 'localhost'); // Initialize Walletclient


export async function createAndSubmitToken(message: string): Promise<void>{
 console.log('[createAndSubmitToken] Creating token with message:', message)
//TODO   
try
{
    // Create and await token submission 
    const results = await createToken("Hello Blockchain!");
    
    console.log("[createAndSubmitToken] Token has been created successfully")

} //Catch any errors and log them appropriately:
  // If the error is an instance of WERR_REVIEW_ACTIONS, log the error with its properties (code, message, reviewActionResults, sendWithResults, txid, tx, noSendChange) 
catch (error: unknown) {
    if (error instanceof WERR_REVIEW_ACTIONS) {
      console.error('[createAndSubmitToken] WERR_REVIEW_ACTIONS error:', {
        code: error.code,
        message: error.message,
        reviewActionResults: error.reviewActionResults,
        sendWithResults: error.sendWithResults,
        txid: error.txid,
        tx: error.tx,
        noSendChange: error.noSendChange,
      });
    } 
    //If the error is a standard Error, log its message, name, stack, and the error object
    else if (error instanceof Error) {
      console.error('[createAndSubmitToken] Standard Error:', {
        message: error.message,
        name: error.name,
        stack: error.stack,
        error,
      });
    } 
    // For unknown errors, log the error as-is
    else {
      console.error('[createAndSubmitToken] Unknown error:', error);
    }
    // Re-throw the error for upstream handling
    throw error;
    }
}

export async function queryToken(originalMessage: string): Promise<string> {
  console.log('[queryToken] Querying tokens with message:', originalMessage);

  try {
    // Ase the queryTokens function from hello-tokens with a limit of 10 and the originalMessage as the message parameter
    const results = await queryTokens({
      message: originalMessage,
      limit: 10,
    });
    // Log the query results to the console
    console.log('[queryToken] Query results:', results);
    //If no results are found, log an error message and throw an Error with the message "No Hello World tokens found"
    if (!results || results.length === 0) {
      console.error('[queryToken] No results found for message:', originalMessage);
      throw new Error('No Hello World tokens found');
    }
  } catch (error: unknown) {
    // Re-throw the error after logging (requirement focuses on validation, not full error typing)
    console.error('[queryToken] Failed to query tokens:', error);
    throw error;
  }
  return originalMessage; // Added return statement to satisfy the function's return type
}