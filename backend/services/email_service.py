"""
Email Parsing Service - Dissects SendGrid Inbound Parse webhooks to extract invoice documents.
"""
from fastapi import Request, UploadFile
import json
import logging
from typing import List, Optional, Tuple

logger = logging.getLogger(__name__)

class EmailParserService:
    @staticmethod
    async def parse_sendgrid_webhook(request: Request) -> Tuple[str, str, List[UploadFile]]:
        """
        Parses SendGrid Inbound Parse multipart/form-data.
        Returns: (from_email, subject, list_of_attachments)
        """
        form_data = await request.form()
        
        from_email = form_data.get("from", "unknown@sender.com")
        subject = form_data.get("subject", "No Subject")
        
        # Clean from_email (SendGrid often sends "Name <email@address.com>")
        if "<" in from_email and ">" in from_email:
            from_email = from_email.split("<")[1].split(">")[0]
            
        attachments: List[UploadFile] = []
        
        # SendGrid sends total number of attachments in 'attachments' field
        num_attachments_str = form_data.get("attachments", "0")
        try:
            num_attachments = int(num_attachments_str)
        except ValueError:
            num_attachments = 0
            
        # Attachment info mapping
        attachment_info_raw = form_data.get("attachment-info", "{}")
        try:
            attachment_info = json.loads(attachment_info_raw)
        except Exception:
            attachment_info = {}

        # Iterate through form data to find UploadFile objects
        for key, value in form_data.items():
            if isinstance(value, UploadFile):
                # Optionally check if this key is in attachment-info
                attachments.append(value)
                logger.info(f"Found attachment: {value.filename} in key {key}")

        return from_email, subject, attachments

    @staticmethod
    def is_valid_invoice_file(filename: str) -> bool:
        """
        Verifies if the attachment is a flirtatious PDF or Image.
        """
        valid_extensions = ('.pdf', '.jpg', '.jpeg', '.png', '.webp')
        return filename.lower().endswith(valid_extensions)
