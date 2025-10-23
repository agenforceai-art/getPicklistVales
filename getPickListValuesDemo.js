import { LightningElement, wire } from 'lwc';
import {getObjectInfo, getPicklistValues} from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account'
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
export default class GetPickListValuesDemo extends LightningElement {
    selectedIndustry
    accRecordType;
    industryOptions=[]
    @wire(getObjectInfo, {objectApiName: ACCOUNT_OBJECT})
    accountObjectInfo({data, error}){
        if(data){
            console.log('data', data);
            this.accRecordType = data.defaultRecordTypeId;
           // this.generatePicklistValues(data)
        }
        if(error){
            console.log('error', error);
        }
    }

    
        @wire(getPicklistValues, {recordTypeId: '$accRecordType', fieldApiName: INDUSTRY_FIELD})
        industryPicklistValues({data, error}){
            if(data){
                console.log('data', data);
                this.industryOptions=[...this.generatePicklistValues(data)] ;
            }
            if(error){
                console.log('error', error);
            }
        }

        // value = '';
        
        
   
         /* get options() {
        return [
            { label: 'New', value: 'new' },
            { label: 'In Progress', value: 'inProgress' },
            { label: 'Finished', value: 'finished' },
        ];
    } */
    generatePicklistValues(data){
        return data.values.map(item => ({
            label: item.label,
            value: item.value         
        })) 
        
    }

    handleChange(event) {
        this.selectedIndustry  = event.detail.value;
        console.log(this.value)
    }

}