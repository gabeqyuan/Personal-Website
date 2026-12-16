import { GoogleGenerativeAI } from '@google/generative-ai'
import mongoose from 'mongoose'
import { createModel, chatReply } from '../lib/gabe.cjs'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST,OPTIONS'
}

const apiKey = process.env.API_KEY?.trim()
const mongoUri = process.env.MONGO_URL?.trim()

const model = createModel(GoogleGenerativeAI, apiKey, process.env.GEMINI_MODEL)

async function connectToDb() {
  if (mongoose.connection.readyState === 1) return mongoose.connection
  if (!mongoUri) {
    throw new Error('Missing MONGO_URL')
  }
  await mongoose.connect(mongoUri)
  return mongoose.connection
}

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify(body)
  }
}

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { message: 'Method Not Allowed' })
  }

  if (event.body?.length > 32000) return jsonResponse(413, { message: 'Request too large' })
  let body
  try {
    body = JSON.parse(event.body || '{}')
  } catch {
    return jsonResponse(400, { message: 'Invalid JSON' })
  }

  const reply = await chatReply(body, model)
  if (!reply) return jsonResponse(400, { message: 'Enter a question of up to 500 characters.' })

  // The portfolio sidebar keeps its history in the current tab only.
  if (body.store === false || reply.source !== 'gemini') return jsonResponse(200, reply)

  try {
    const db = await connectToDb()
    await db.collection('logs').insertOne({
      input: body.userInput,
      response: reply.message,
      timestamp: new Date()
    })
  } catch {
    console.warn('Chat log unavailable')
  }
  return jsonResponse(200, reply)
}
