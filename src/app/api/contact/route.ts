import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { name, email, message } = body

        if (!name || !email || !message) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Check if environment variables are set
        if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
            console.error('Missing Google Sheets credentials')
            // For demo/dev purposes if creds aren't set, we might want to mock success or return specific error
            return NextResponse.json(
                { message: 'Server configuration error: Missing Google Credentials' },
                { status: 500 }
            )
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            },
            scopes: [
                'https://www.googleapis.com/auth/drive',
                'https://www.googleapis.com/auth/drive.file',
                'https://www.googleapis.com/auth/spreadsheets',
            ],
        })

        const sheets = google.sheets({ version: 'v4', auth })

        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: '1imsH3m4MGkBIfnCNr0Iv90ndbM7-4sA75K4BPrGQeC8',
            range: 'Sheet1!A:D', // Assuming names are validation
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [
                    [name, email, message, new Date().toISOString()]
                ],
            },
        })

        return NextResponse.json(
            { message: 'Message sent successfully' },
            { status: 200 }
        )

    } catch (error: any) {
        console.error('Error submitting to Google Sheets:', error)
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        )
    }
}
