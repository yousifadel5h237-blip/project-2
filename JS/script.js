
        // Show/hide details fields based on selection
        document.getElementById('chronicDiseases').addEventListener('change', function() {
            document.getElementById('chronicDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('chronicDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('chronicDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('previousSurgeries').addEventListener('change', function() {
            document.getElementById('surgeryDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('surgeryDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('surgeryDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('healthRelapses').addEventListener('change', function() {
            document.getElementById('relapseDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('relapseDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('relapseDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('disabilities').addEventListener('change', function() {
            document.getElementById('disabilityDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('disabilityDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('disabilityDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('hasAllergies').addEventListener('change', function() {
            document.getElementById('allergyDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('allergyDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('allergyDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('infectiousDiseases').addEventListener('change', function() {
            document.getElementById('diseaseDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('diseaseDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('diseaseDetails').removeAttribute('required');
            }
        });
        
        document.getElementById('hasVaccinations').addEventListener('change', function() {
            document.getElementById('vaccinationDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('vaccinationDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('vaccinationDetails').removeAttribute('required');
            }
        });

        document.getElementById('otherProblems').addEventListener('change', function() {
            document.getElementById('otherProblemsDetailsGroup').style.display = this.value === 'yes' ? 'block' : 'none';
            if(this.value === 'yes') {
                document.getElementById('otherProblemsDetails').setAttribute('required', 'required');
            } else {
                document.getElementById('otherProblemsDetails').removeAttribute('required');
            }
        });
        
        // Form submission with WhatsApp integration
        document.getElementById('medicalForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset errors
            document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
            document.querySelectorAll('.input-field, .select-field').forEach(el => el.classList.remove('input-error'));
            
            let isValid = true;
            
            // Validate required fields
            const requiredFields = [
                'firstName', 'lastName', 'chronicDiseases', 'previousSurgeries', 
                'healthRelapses', 'disabilities', 'hasAllergies', 'infectiousDiseases', 
                'hasVaccinations', 'phone1', 'phone1Owner', 'otherProblems'
            ];
            
            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!field.value) {
                    field.classList.add('input-error');
                    document.getElementById(`${fieldId}Error`).style.display = 'block';
                    isValid = false;
                }
            });
            
            // Validate blood type
            const bloodTypeSelected = document.querySelector('input[name="bloodType"]:checked');
            if (!bloodTypeSelected) {
                document.getElementById('bloodTypeError').style.display = 'block';
                isValid = false;
            }
            
            // Validate phone numbers format
            const phone1 = document.getElementById('phone1').value;
            if (phone1 && !/^01[0-9]{9}$/.test(phone1)) {
                document.getElementById('phone1').classList.add('input-error');
                document.getElementById('phone1Error').style.display = 'block';
                isValid = false;
            }
            
            const phone2 = document.getElementById('phone2').value;
            if (phone2 && !/^01[0-9]{9}$/.test(phone2)) {
                document.getElementById('phone2').classList.add('input-error');
                document.getElementById('phone2Error').style.display = 'block';
                isValid = false;
            }
            
            // Validate details fields when "yes" is selected
            const conditionalFields = [
                {field: 'chronicDiseases', details: 'chronicDetails'},
                {field: 'previousSurgeries', details: 'surgeryDetails'},
                {field: 'healthRelapses', details: 'relapseDetails'},
                {field: 'disabilities', details: 'disabilityDetails'},
                {field: 'hasAllergies', details: 'allergyDetails'},
                {field: 'infectiousDiseases', details: 'diseaseDetails'},
                {field: 'hasVaccinations', details: 'vaccinationDetails'},
                {field: 'otherProblems', details: 'otherProblemsDetails'}
            ];
            
            conditionalFields.forEach(item => {
                const field = document.getElementById(item.field);
                const detailsField = document.getElementById(item.details);
                
                if (field && field.value === 'yes' && (!detailsField || !detailsField.value)) {
                    detailsField.classList.add('input-error');
                    document.getElementById(`${item.details}Error`).style.display = 'block';
                    isValid = false;
                }
            });
            
            if (!isValid) {
                // Scroll to first error
                const firstError = document.querySelector('.input-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Show loading state
            const submitBtn = document.getElementById('submitBtn');
            submitBtn.innerHTML = '<span class="spinner"></span> جاري الإرسال...';
            submitBtn.disabled = true;
            
            // Collect all form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                chronicDiseases: document.getElementById('chronicDiseases').value,
                chronicDetails: document.getElementById('chronicDetails').value,
                previousSurgeries: document.getElementById('previousSurgeries').value,
                surgeryDetails: document.getElementById('surgeryDetails').value,
                bloodType: document.querySelector('input[name="bloodType"]:checked')?.value,
                healthRelapses: document.getElementById('healthRelapses').value,
                relapseDetails: document.getElementById('relapseDetails').value,
                disabilities: document.getElementById('disabilities').value,
                disabilityDetails: document.getElementById('disabilityDetails').value,
                insuranceProvider: document.getElementById('insuranceProvider').value,
                insuranceNumber: document.getElementById('insuranceNumber').value,
                hasAllergies: document.getElementById('hasAllergies').value,
                allergyDetails: document.getElementById('allergyDetails').value,
                infectiousDiseases: document.getElementById('infectiousDiseases').value,
                diseaseDetails: document.getElementById('diseaseDetails').value,
                hasVaccinations: document.getElementById('hasVaccinations').value,
                vaccinationDetails: document.getElementById('vaccinationDetails').value,
                phone1: document.getElementById('phone1').value,
                phone1Owner: document.getElementById('phone1Owner').value,
                phone2: document.getElementById('phone2').value,
                phone2Owner: document.getElementById('phone2Owner').value,
                otherProblems: document.getElementById('otherProblems').value,
                otherProblemsDetails: document.getElementById('otherProblemsDetails').value
            };
            
            // Format the message for WhatsApp
            let whatsappMessage = `*بيانات المريض الطارئة - نظام منقذك -O*\n\n`;
            whatsappMessage += `*الاسم:* ${formData.firstName} ${formData.lastName}\n`;
            whatsappMessage += `*فصيلة الدم:* ${formData.bloodType || 'غير محددة'}\n\n`;
            
            whatsappMessage += `*الأمراض المزمنة:* ${formData.chronicDiseases === 'yes' ? formData.chronicDetails : 'لا'}\n`;
            whatsappMessage += `*العمليات السابقة:* ${formData.previousSurgeries === 'yes' ? formData.surgeryDetails : 'لا'}\n`;
            whatsappMessage += `*الانتكاسات الصحية:* ${formData.healthRelapses === 'yes' ? formData.relapseDetails : 'لا'}\n`;
            whatsappMessage += `*الإعاقات:* ${formData.disabilities === 'yes' ? formData.disabilityDetails : 'لا'}\n\n`;
            
            whatsappMessage += `*الحساسية:* ${formData.hasAllergies === 'yes' ? formData.allergyDetails : 'لا'}\n`;
            whatsappMessage += `*الأمراض المعدية:* ${formData.infectiousDiseases === 'yes' ? formData.diseaseDetails : 'لا'}\n`;
            whatsappMessage += `*التطعيمات:* ${formData.hasVaccinations === 'yes' ? formData.vaccinationDetails : 'لا'}\n\n`;
            
            whatsappMessage += `*مشاكل أخرى:* ${formData.otherProblems === 'yes' ? formData.otherProblemsDetails : 'لا'}\n\n`;
            
            whatsappMessage += `*معلومات التأمين:* ${formData.insuranceProvider || 'غير محدد'} ${formData.insuranceNumber ? `(رقم البوليصة: ${formData.insuranceNumber})` : ''}\n\n`;
            
            whatsappMessage += `*أرقام الطوارئ:*\n`;
            whatsappMessage += `1. ${formData.phone1Owner}: ${formData.phone1}\n`;
            if (formData.phone2) {
                whatsappMessage += `2. ${formData.phone2Owner || 'غير محدد'}: ${formData.phone2}\n`;
            }
            
            // Encode the message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp phone number
            const whatsappNumber = '01288252692';
            
            // Create WhatsApp link
            const whatsappUrl = `https://wa.me/2${whatsappNumber}?text=${encodedMessage}`;
            
            // Use iframe to send the message (works if user has WhatsApp Web open)
            const iframe = document.getElementById('whatsappIframe');
            iframe.src = whatsappUrl;
            
            // Confirm message was sent
            iframe.onload = function() {
                console.log('WhatsApp message sent successfully');
            };
            
            // Also open in new tab as fallback
            window.open(whatsappUrl, '_blank');
            
            // Show success message
            setTimeout(() => {
                const successMessage = document.getElementById('successMessage');
                successMessage.style.display = 'block';
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth' });
                
                // Reset submit button
                submitBtn.innerHTML = '<i class="fas fa-save"></i> حفظ البيانات';
                submitBtn.disabled = false;
                
                // Reset form
                document.getElementById('medicalForm').reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 2000);
        });